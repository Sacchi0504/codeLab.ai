import React, { useState, useEffect, useContext } from 'react';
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

  const { user, register, signInGoogle, signInGoogleRedirect, signInGithub } = useContext(UserContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Redirect to dashboard if user is already authenticated or just returned from redirect sign-in
  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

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
      setError('Please accept the CodeLab terms of service to continue.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(email.trim(), password, fullName.trim(), username.trim());
      showToast('Account created! Welcome to CodeLab.', 'success');
      navigate('/dashboard');
    } catch (err) {
      console.warn('[Firebase Auth] Registration error:', err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please log in instead.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Please choose a stronger password.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address format.');
      } else if (err.message && err.message.toLowerCase().includes('client is offline')) {
        // If Firestore was offline but Firebase Auth user succeeded, proceed to dashboard
        showToast('Account registered! Profile will synchronize when online.', 'info');
        navigate('/dashboard');
      } else {
        setError(err.message || 'Registration failed. Please check your inputs.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await signInGoogle();
      if (result && result.user) {
        showToast('Signed up via Google!', 'success');
        navigate('/dashboard');
      } else {
        showToast('Connecting to Google secure sign-in...', 'info');
      }
    } catch (err) {
      console.warn('[Google Auth] Sign-up error:', err.code, err.message);
      if (err.code === 'auth/unauthorized-domain') {
        setError('Domain not authorized in Firebase. Please open via http://localhost:5173 (not 127.0.0.1) or add your domain in Firebase Authentication > Settings > Authorized domains.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Google Sign-In provider is disabled in Firebase Console. Go to Firebase Console > Authentication > Sign-in method and enable Google.');
      } else {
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
      const result = await signInGithub();
      if (result && result.user) {
        showToast('Signed up via GitHub!', 'success');
        navigate('/dashboard');
      } else {
        showToast('Connecting to GitHub secure sign-in...', 'info');
      }
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'GitHub registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex flex-col md:flex-row text-[#20212A] font-sans selection:bg-[#E98B70]/20 selection:text-[#20212A]">
      
      {/* LEFT COLUMN: Auth Form */}
      <div className="w-full md:w-1/2 lg:w-5/12 p-8 sm:p-12 lg:p-14 flex flex-col justify-between border-r border-[#E9E1DC] bg-white z-10 overflow-y-auto">
        <div>
          {/* Brand header */}
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8 group">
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
          <div className="mb-6">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#20212A] tracking-tight mb-2">
              Your next build starts here.
            </h1>
            <p className="font-sans text-[#66636A] text-sm leading-relaxed">
              Create your account to unlock collaborative rooms, the coding assistant, and project workspaces.
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <i className="ri-error-warning-line text-sm mt-0.5 text-rose-600"></i>
              <span className="font-medium">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Chen"
                required
                className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@team.dev"
                  required
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="alexchen"
                  required
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-[#20212A] mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-[#FFF9F5] border border-[#E9E1DC] focus:border-[#E98B70] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#20212A] placeholder-[#66636A]/50 outline-none transition font-mono"
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#66636A] select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#E9E1DC] text-[#E98B70] focus:ring-0"
                />
                <span>
                  I agree to the <a href="#" className="text-[#E98B70] underline font-medium">Terms of Service</a> and{' '}
                  <a href="#" className="text-[#E98B70] underline font-medium">Privacy Policy</a>.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-[#E98B70] hover:bg-[#d67b61] text-white font-sans font-semibold text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin text-base"></i>
                  <span>Creating Account...</span>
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
              <div className="w-full border-t border-[#E9E1DC]"></div>
            </div>
            <span className="relative px-3 bg-white text-xs font-sans uppercase tracking-wider text-[#66636A]">
              Or sign up with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGithubSignup}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-[#FFF9F5] border border-[#E9E1DC] text-xs font-medium text-[#20212A] transition disabled:opacity-50 shadow-sm cursor-pointer"
            >
              <i className="ri-github-fill text-base"></i>
              <span>GitHub</span>
            </button>
            <button
              type="button"
              onClick={handleGoogleSignup}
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

        {/* Footer login prompt */}
        <div className="pt-6 text-center text-xs text-[#66636A]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#E98B70] hover:underline font-semibold">
            Log in
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN: Feature Highlights */}
      <div className="hidden md:flex flex-1 relative bg-[#FFF9F5] p-8 lg:p-16 flex-col justify-between overflow-hidden">
        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#66636A]">
          <span>Collaborative Coding Platform</span>
          <span className="text-[#E98B70] font-medium">Code. Collaborate. Build Better.</span>
        </div>

        <div className="relative z-10 max-w-md mx-auto w-full space-y-4 my-auto">
          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#E98B70]/10 text-[#E98B70] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-team-line"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">Real-Time Collaboration</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Shared rooms with synchronized editing, live presence indicators, and team snippet broadcasts.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#A99BE8]/15 text-[#A99BE8] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-sparkling-fill"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">AI-Powered Assistant</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Get contextual explanations, automated debugging, and code suggestions with one-click apply controls.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E1DC] shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#B6CDB5]/40 text-[#20212A] flex items-center justify-center flex-shrink-0 text-lg">
              <i className="ri-terminal-box-line"></i>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#20212A]">Integrated Development Environment</h4>
              <p className="font-sans text-xs text-[#66636A] mt-1 leading-relaxed">
                Full-featured editor, project file tree, and built-in execution runtime directly in the browser.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-[#66636A] font-mono text-center">
          "Code. Collaborate. Build Better."
        </div>
      </div>

    </div>
  );
}
