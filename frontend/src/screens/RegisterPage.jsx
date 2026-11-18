import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/user.context';
import { useToast } from '../context/toast.context';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, signInGoogle, signInGithub } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify both fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!agreedTerms) {
      setError('Please accept the CodeLab AI terms of service to continue.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(email.trim(), password, fullName.trim(), username.trim());
      showToast('Firebase account created! Welcome to CodeLab AI.', 'success');
      navigate('/dashboard');
    } catch (err) {
      console.warn('[Firebase Auth] Registration error:', err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please log in instead.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Please choose a stronger password.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address format.');
      } else {
        setError(err.message || 'Registration failed. Please check inputs.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError('');
    try {
      await signInGoogle();
      showToast('Signed up via Google!', 'success');
      navigate('/dashboard');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'Google registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGithubSignup = async () => {
    setLoading(true);
    setError('');
    try {
      await signInGithub();
      showToast('Signed up via GitHub!', 'success');
      navigate('/dashboard');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'GitHub registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] flex flex-col md:flex-row text-white selection:bg-purple-600/30 selection:text-purple-200">
      
      {/* LEFT COLUMN: Auth Form */}
      <div className="w-full md:w-1/2 lg:w-5/12 p-8 sm:p-12 lg:p-14 flex flex-col justify-between border-r border-white/[0.08] bg-[#09090B] z-10 overflow-y-auto">
        <div>
          {/* Brand header */}
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-400 p-[1px]">
              <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                  <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
                </svg>
              </div>
            </div>
            <span className="font-semibold text-white tracking-tight text-lg">CodeLab AI</span>
          </Link>

          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              Your next build starts here.
            </h1>
            <p className="text-white/60 text-sm">
              Create your verified account on Firebase to unlock collaborative rooms and WebContainers.
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2">
              <i className="ri-error-warning-line text-sm mt-0.5"></i>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Chen"
                required
                className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@team.dev"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="alexchen"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none transition font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none transition font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none transition font-mono"
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-white/60 select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-0"
                />
                <span>
                  I agree to the <a href="#" className="text-purple-400 underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-purple-400 underline">Privacy Policy</a>.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/25 transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-base"></i>
                  <span>Creating Firebase Account...</span>
                </>
              ) : (
                <>
                  <span>Create Free Account</span>
                  <i className="ri-arrow-right-line"></i>
                </>
              )}
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.08]"></div>
            </div>
            <span className="relative px-3 bg-[#09090B] text-xs font-mono uppercase text-white/40">
              Or sign up with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGithubSignup}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#111114] hover:bg-[#151519] border border-white/[0.08] hover:border-white/20 text-xs font-medium text-white/80 transition disabled:opacity-50"
            >
              <i className="ri-github-fill text-base"></i>
              <span>GitHub</span>
            </button>
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#111114] hover:bg-[#151519] border border-white/[0.08] hover:border-white/20 text-xs font-medium text-white/80 transition disabled:opacity-50"
            >
              <i className="ri-google-fill text-base text-rose-400"></i>
              <span>Google</span>
            </button>
          </div>
        </div>

        {/* Footer login prompt */}
        <div className="pt-6 text-center text-xs text-white/50">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium">
            Log in
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN: Feature Highlights */}
      <div className="hidden md:flex flex-1 relative bg-gradient-to-br from-[#0B0B0E] via-[#0E0E14] to-[#14101F] p-8 lg:p-16 flex-col justify-between overflow-hidden border-l border-white/[0.04]">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/50">
          <span>Enterprise grade sandbox</span>
          <span className="text-emerald-400">Firebase & WebContainers</span>
        </div>

        <div className="relative z-10 max-w-md mx-auto w-full space-y-6 my-auto">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="w-8 h-8 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-team-line"></i>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Live Multiplayer Coding</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  Real-time CRDT document synchronization with Firestore listeners and zero merge conflicts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-terminal-box-line"></i>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">In-Browser Node.js</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  Full WebContainers mean npm packages, servers, and scripts execute in your browser tab safely.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-sparkling-fill"></i>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Groq AI Pair Programming</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  Fast code generation with GPT-OSS 20B/120B and Qwen models on trusted server infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/40 font-mono">
          "Think together. Build together. Code together."
        </div>
      </div>

    </div>
  );
}
