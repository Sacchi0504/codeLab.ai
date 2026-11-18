import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/user.context';
import { useToast } from '../context/toast.context';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const { login, signInGoogle, signInGithub, resetPassword } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email.trim(), password);
      showToast('Welcome back to CodeLab AI!', 'success');
      navigate('/dashboard');
    } catch (err) {
      console.warn('[Firebase Auth] Login error:', err.code, err.message);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Invalid email address or password. Please verify your credentials.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Access temporarily disabled due to many failed attempts. Try again later.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network connection error. Check your connection or emulator status.');
      } else {
        setError(err.message || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInGoogle();
      showToast('Authenticated via Google!', 'success');
      navigate('/dashboard');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'Google authentication failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInGithub();
      showToast('Authenticated via GitHub!', 'success');
      navigate('/dashboard');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'GitHub authentication failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    try {
      await resetPassword(forgotEmail.trim());
      showToast(`Password reset link dispatched to ${forgotEmail}`, 'info');
      setForgotModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Failed to dispatch reset email', 'error');
    } finally {
      setForgotSent(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] flex flex-col md:flex-row text-white selection:bg-purple-600/30 selection:text-purple-200">
      
      {/* LEFT COLUMN: Auth Form */}
      <div className="w-full md:w-1/2 lg:w-5/12 p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-r border-white/[0.08] bg-[#09090B] z-10">
        <div>
          {/* Brand header */}
          <Link to="/" className="inline-flex items-center gap-2.5 mb-12 group">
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
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              Welcome back, builder.
            </h1>
            <p className="text-white/60 text-sm">
              Enter your Firebase credentials to enter your rooms and synchronized team projects.
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-6 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2">
              <i className="ri-error-warning-line text-sm mt-0.5"></i>
              <div className="flex-1">
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@codelab.ai"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition"
                />
                <i className="ri-mail-line absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm"></i>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs text-purple-400 hover:text-purple-300 transition"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-[#111114] border border-white/[0.08] focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition font-mono"
                />
                <i className="ri-lock-line absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm"></i>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-white/60 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-0"
                />
                <span>Remember this workstation</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/25 transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-base"></i>
                  <span>Authenticating with Firebase...</span>
                </>
              ) : (
                <>
                  <span>Sign In with Firebase</span>
                  <i className="ri-arrow-right-line"></i>
                </>
              )}
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.08]"></div>
            </div>
            <span className="relative px-3 bg-[#09090B] text-xs font-mono uppercase text-white/40">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGithubLogin}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#111114] hover:bg-[#151519] border border-white/[0.08] hover:border-white/20 text-xs font-medium text-white/80 transition disabled:opacity-50"
            >
              <i className="ri-github-fill text-base"></i>
              <span>GitHub</span>
            </button>
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#111114] hover:bg-[#151519] border border-white/[0.08] hover:border-white/20 text-xs font-medium text-white/80 transition disabled:opacity-50"
            >
              <i className="ri-google-fill text-base text-rose-400"></i>
              <span>Google</span>
            </button>
          </div>
        </div>

        {/* Footer signup prompt */}
        <div className="pt-8 text-center text-xs text-white/50">
          New to CodeLab AI?{' '}
          <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">
            Create an account
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Coding Workspace Illustration */}
      <div className="hidden md:flex flex-1 relative bg-gradient-to-br from-[#0B0B0E] via-[#0E0E14] to-[#14101F] p-8 lg:p-16 flex-col justify-between overflow-hidden border-l border-white/[0.04]">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Firebase Authentication & Cloud Firestore</span>
          </div>
          <span>v2.0-secure</span>
        </div>

        {/* Visual Card */}
        <div className="relative z-10 max-w-lg mx-auto w-full space-y-4 my-auto">
          <div className="p-5 rounded-xl bg-[#111114]/90 border border-white/[0.1] shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3 text-xs font-mono text-white/50">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-white/80">firebase-auth.ts</span>
              </div>
              <span className="text-purple-400 font-medium">Verified Session</span>
            </div>
            <pre className="font-mono text-xs text-white/80 leading-relaxed overflow-x-auto">
              <span className="text-purple-400">const</span> user = <span className="text-purple-400">await</span> <span className="text-sky-300">authService</span>.<span className="text-yellow-300">login</span>(email, pass);{'\n'}
              <span className="text-purple-400">const</span> token = <span className="text-purple-400">await</span> user.<span className="text-yellow-300">getIdToken</span>();{'\n'}
              <span className="text-white/50">// Authoritative UID verified by security rules</span>{'\n'}
              <span className="text-sky-300">console</span>.<span className="text-yellow-300">log</span>(<span className="text-emerald-300">"Session UID:"</span>, user.uid);
            </pre>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/40 font-mono">
          "One room. One team. Infinite possibilities."
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111114] border border-white/[0.1] rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Reset Password</h3>
              <button onClick={() => setForgotModalOpen(false)} className="text-white/40 hover:text-white">
                <i className="ri-close-line text-lg"></i>
              </button>
            </div>
            <p className="text-sm text-white/60 mb-6">
              Enter your registered email address to receive a secure Firebase reset link.
            </p>
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="developer@codelab.ai"
                required
                className="w-full bg-[#151519] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-500"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotSent}
                  className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white flex items-center gap-1.5"
                >
                  {forgotSent ? 'Sending...' : 'Send Reset Link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
