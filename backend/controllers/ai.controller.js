import { executeGroqGeneration } from '../services/groq.service.js';
import { listAllModels, validateAndGetModel } from '../services/modelRegistry.js';
import { adminDb } from '../services/firebase.service.js';

/**
 * Handle AI Code Generation
 */
export const handleGenerateCode = async (req, res) => {
  const { roomId, prompt, model, activeFile, fileContent, filesContext } = req.body;
  const user = req.user;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  if (!roomId || typeof roomId !== 'string') {
    return res.status(400).json({ error: 'Room ID is required.' });
  }

  try {
    // 1. Verify user membership in room (server-side authorization)
    const memberDoc = await adminDb
      .collection('rooms')
      .doc(roomId)
      .collection('members')
      .doc(user.uid)
      .get();

    // In dev mode, allow owner or automatic membership if room exists
    const roomDoc = await adminDb.collection('rooms').doc(roomId).get();
    if (!memberDoc.exists && roomDoc.exists && roomDoc.data()?.ownerId !== user.uid) {
      console.warn(`[AI Controller] User ${user.uid} is not a verified member of room ${roomId}`);
      // If room is private, reject access
      if (roomDoc.data()?.visibility === 'private') {
        return res.status(403).json({ error: 'Forbidden: You must be a member of this room to use AI co-pilot.' });
      }
    }

    // 2. Execute Groq AI generation
    const modelConfig = validateAndGetModel(model);
    const generationResult = await executeGroqGeneration({
      prompt,
      modelId: modelConfig.id,
      activeFile,
      fileContent,
      filesContext
    });

    // 3. Persist generation record in Firestore rooms/{roomId}/aiGenerations
    const genCol = adminDb.collection('rooms').doc(roomId).collection('aiGenerations');
    const genDocRef = genCol.doc();

    const generationRecord = {
      generationId: genDocRef.id,
      roomId,
      userId: user.uid,
      userName: user.displayName || user.email?.split('@')[0] || 'Developer',
      prompt,
      model: modelConfig.id,
      status: 'completed',
      result: {
        explanation: generationResult.explanation,
        artifacts: generationResult.artifacts,
        rawOutput: generationResult.rawOutput
      },
      tokensUsed: generationResult.tokensUsed,
      createdAt: new Date()
    };

    try {
      await genDocRef.set(generationRecord);

      // 4. Log room activity
      await adminDb.collection('rooms').doc(roomId).collection('activity').add({
        type: 'ai_generate',
        userId: user.uid,
        userName: user.displayName || 'Developer',
        description: `generated code with ${modelConfig.displayName}`,
        createdAt: new Date()
      });

      // 5. Update user aiUsage record
      const usageRef = adminDb.collection('aiUsage').doc(user.uid);
      const usageDoc = await usageRef.get();
      const currentTokens = (usageDoc.exists && usageDoc.data()?.monthlyTokens) || 0;
      const currentReqs = (usageDoc.exists && usageDoc.data()?.requestCount) || 0;

      await usageRef.set({
        userId: user.uid,
        monthlyTokens: currentTokens + (generationResult.tokensUsed?.totalTokens || 0),
        requestCount: currentReqs + 1,
        lastRequestAt: new Date()
      }, { merge: true });
    } catch (firestoreErr) {
      console.warn('[AI Controller] Firestore write warning (continuing with generation):', firestoreErr.message);
    }

    // 6. Return normalized response
    return res.status(200).json(generationRecord);
  } catch (err) {
    console.error('[AI Controller] Generation failed:', err);
    return res.status(500).json({
      error: 'GenerationError',
      message: err.message
    });
  }
};

/**
 * Handle Model Registry Listing
 */
export const handleGetModels = async (req, res) => {
  try {
    const models = listAllModels();
    return res.status(200).json(models);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

/**
 * Handle AI Usage Inquiry
 */
export const handleGetUsage = async (req, res) => {
  const user = req.user;
  try {
    const usageDoc = await adminDb.collection('aiUsage').doc(user.uid).get();
    if (!usageDoc.exists) {
      return res.status(200).json({
        userId: user.uid,
        monthlyTokens: 0,
        requestCount: 0,
        limitTokens: 250000
      });
    }
    return res.status(200).json({
      ...usageDoc.data(),
      limitTokens: 250000
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export default {
  handleGenerateCode,
  handleGetModels,
  handleGetUsage
};
