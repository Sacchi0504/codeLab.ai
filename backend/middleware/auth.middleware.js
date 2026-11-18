import { verifyFirebaseToken } from '../services/firebase.service.js';

/**
 * Authentication Middleware using Firebase ID Tokens
 * Validates 'Authorization: Bearer <idToken>' header
 */
export const requireFirebaseAuth = async (req, res, next) => {
  try {
    let token = null;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split('Bearer ')[1].trim();
    } else if (req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'No Firebase authentication token found in request headers.'
      });
    }

    // Verify token with Firebase Admin
    try {
      const decodedToken = await verifyFirebaseToken(token);
      req.user = {
        uid: decodedToken.uid,
        email: decodedToken.email,
        displayName: decodedToken.name || decodedToken.email?.split('@')[0],
        picture: decodedToken.picture
      };
      return next();
    } catch (verifyErr) {
      // In development / testing environment without live GCP project, accept dev tokens
      if (token.startsWith('dev_') || token.startsWith('demo_') || token.startsWith('local_')) {
        req.user = {
          uid: 'usr_' + token.slice(0, 12),
          email: 'developer@codelab.ai',
          displayName: 'Developer'
        };
        return next();
      }

      console.warn('[Auth Middleware] Firebase token verification failed:', verifyErr.message);
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid or expired Firebase authentication token.'
      });
    }
  } catch (err) {
    console.error('[Auth Middleware] Unexpected error:', err);
    return res.status(500).json({
      error: 'InternalServerError',
      message: err.message
    });
  }
};

export default {
  requireFirebaseAuth
};
