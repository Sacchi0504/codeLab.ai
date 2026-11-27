import React, { useState, useEffect, useContext } from 'react';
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

  const { user, login, signInGoogle, signInGoogleRedirect, signInGithub, resetPassword } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Redirect to dashboard if user is already authenticated or just returned from redirect sign-in
  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email.trim(), password);
      showToast('Welcome back to CodeLab!', 'success');
      navigate('/dashboard');
    } catch (err) {
      console.warn('[Firebase Auth] Login error:', err.code, err.message);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Invalid email address or password. Please verify your credentials.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Access temporarily disabled due to many failed attempts. Try again later.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network connection error. Check your internet connection.');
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
      const result = await signInGoogle();
      if (result && result.user) {
        showToast('Authenticated via Google!', 'success');
        navigate('/dashboard');
      } else {
        showToast('Connecting to Google secure sign-in...', 'info');
      }
    } catch (err) {
      console.warn('[Google Auth] Sign-in error:', err.code, err.message);
      if (err.code === 'auth/unauthorized-domain') {
        setError('Domain not authorized in Firebase. Please open via http://localhost:5173 (not 127.0.0.1) or add your domain in Firebase Authentication > Settings > Authorized domains.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Google Sign-In provider is disabled in Firebase Console. Go to Firebase Console > Authentication > Sign-in method and enable Google.');
      } else {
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
      const result = await signInGithub();
      if (result && result.user) {
        showToast('Authenticated via GitHub!', 'success');
        navigate('/dashboard');
      } else {
        showToast('Connecting to GitHub secure sign-in...', 'info');
      }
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
      showToast(`Password reset link sent to ${forgotEmail}`, 'info');
      setForgotModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Failed to dispatch reset email', 'error');
    } finally {
      setForgotSent(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex flex-col md:flex-row text-[#20212A] font-sans selection:bg-[#E98B70]/20 selection:text-[#20212A]">
      
      {/* LEFT COLUMN: Auth Form */}
      <div className="w-full md:w-1/2 lg:w-5/12 p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-r border-[#E9E1DC] bg-white z-10">
        <div>
          {/* Brand header */}
          <Link to="/" className="inline-flex items-center gap-2.5 mb-12 group">
            <div className="w-8 h-8 rounded-lg bg-[#E98B70] flex items-center justify-center text-white">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
                <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-[#20212A] tracking-tight">CodeLab</span>
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#20212A] tracking-tight mb-2">
              Welcome back.
            </h1>
            <p className="font-sans text-[#66636A] text-sm leading-relaxed">
              Sign in to access your coding rooms, projects, and collaborative sessions.
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <i className="ri-error-warning-line text-sm mt-0.5 text-rose-600"></i>
              <div className="flex-1 font-medium">
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@codelab.ai"
                  required
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition"
                />
                <i className="ri-mail-line absolute right-3.5 top-1/2 -translate-y-1/2 text-[#66636A] text-sm"></i>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-sans font-semibold text-[#20212A]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs text-[#E98B70] hover:underline transition font-medium"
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
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition font-mono"
                />
                <i className="ri-lock-line absolute right-3.5 top-1/2 -translate-y-1/2 text-[#66636A] text-sm"></i>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#66636A] pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#E9E1DC] text-[#E98B70] focus:ring-0"
                />
                <span>Remember this workstation</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white font-sans font-semibold text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-base"></i>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <i className="ri-arrow-right-line"></i>
                </>
              )}
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E9E1DC]"></div>
            </div>
            <span className="relative px-3 bg-white text-xs font-sans uppercase tracking-wider text-[#66636A]">
              Or sign in with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGithubLogin}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-[#FFF9F5] border border-[#E9E1DC] text-xs font-medium text-[#20212A] transition disabled:opacity-50 shadow-sm cursor-pointer"
            >
              <i className="ri-github-fill text-base"></i>
              <span>GitHub</span>
            </button>
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-[#FFF9F5] border border-[#E9E1DC] text-xs font-medium text-[#20212A] transition disabled:opacity-50 shadow-sm cursor-pointer"
            >
              <i className="ri-google-fill text-base text-rose-500"></i>
              <span>Google</span>
            </button>
          </div>

          <div className="mt-2.5 text-center">
            <button
              type="button"
              onClick={() => signInGoogleRedirect()}
              className="text-[11px] text-[#66636A] hover:text-[#E98B70] underline transition cursor-pointer"
            >
              Popup blocked? Use direct Google redirect
            </button>
          </div>
        </div>

        {/* Footer signup prompt */}
        <div className="pt-8 text-center text-xs text-[#66636A]">
          Don't have an account yet?{' '}
          <Link to="/register" className="text-[#E98B70] hover:underline font-semibold">
            Create an account
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN: Feature Highlights */}
      <div className="hidden md:flex flex-1 relative bg-[#FFF9F5] p-8 lg:p-16 flex-col justify-between overflow-hidden">
        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#66636A]">
          <span>CodeLab Platform</span>
          <span className="text-[#E98B70] font-medium">Real-Time Development</span>
        </div>

        <div className="relative z-10 max-w-md mx-auto w-full space-y-4 my-auto">
          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#E98B70]/10 text-[#E98B70] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-folder-code-line"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">Project Management</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Organize coding workspaces, invite teammates, and manage project files seamlessly.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#A99BE8]/15 text-[#A99BE8] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-robot-2-line"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">AI Pair Programming</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Generate components, refactor code, and inspect execution output alongside your team.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#B6CDB5]/40 text-[#20212A] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-code-s-slash-line"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">In-Browser Execution</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Execute code directly in the browser environment with instant console logs and output.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-[#66636A] font-mono text-center">
          "Code. Collaborate. Build Better."
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E9E1DC] rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-heading text-lg font-bold text-[#20212A] mb-2">Reset Password</h3>
            <p className="font-sans text-xs text-[#66636A] mb-4">
              Enter your registered email address and we'll send you a password recovery link.
            </p>
            <form onSubmit={handleForgotPassword} className="space-y-3">
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="developer@codelab.ai"
                required
                className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] outline-none"
              />
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-[#66636A] hover:text-[#20212A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotSent}
                  className="px-4 py-2 rounded-xl bg-[#E98B70] text-white text-xs font-semibold hover:bg-[#d67b61] transition disabled:opacity-50"
                >
                  {forgotSent ? 'Sending...' : 'Send Link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
