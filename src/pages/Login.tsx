import { useEffect, useState, type FormEvent } from 'react';
import { Buoy } from '../components/Rail';
import { signIn, type AuthSession } from '../lib/auth';

export default function Login({
  session = null,
  onBack,
  onSuccess,
  onSignOut,
}: {
  session?: AuthSession | null;
  onBack: () => void;
  onSuccess: () => void;
  onSignOut?: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Sign in — GDG Madurai';
    return () => {
      document.title = 'GDG Madurai — Google Developer Groups Madurai';
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    const trimmed = email.trim();

    if (!trimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    signIn(trimmed);
    setStatus(`Signed in as ${trimmed}.`);
    onSuccess();
  };

  const handleGoogle = () => {
    setErrors({});
    signIn('iniyan.krishnan@gdgmadurai.org');
    setStatus('Signed in locally as iniyan.krishnan@gdgmadurai.org.');
    onSuccess();
  };

  return (
    <main className="page login-page">
      <div className="login-wrap">
        <a
          href="/"
          className="login-back"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          <span aria-hidden="true">←</span> Back to GDG Madurai
        </a>

        <section className="login-card" aria-labelledby="login-heading">
          <div className="login-bar" aria-hidden="true" />

          <div className="login-head">
            <div className="login-logo">
              <Buoy />
            </div>
            <h1 id="login-heading" className="login-title">
              Sign in to <span className="login-title__brand">GDG Madurai</span>
            </h1>
            <p className="login-sub">
              Access meetup check-ins and your GDG Madurai member profile.
            </p>
          </div>

          {session ? (
            <div className="login-form" style={{ marginTop: 24 }}>
              <p className="login-status" role="status" style={{ marginTop: 0 }}>
                Signed in as {session.email}.
              </p>
              <button
                type="button"
                className="login-submit"
                onClick={onBack}
              >
                Continue to GDG Madurai
              </button>
              {onSignOut && (
                <button
                  type="button"
                  className="login-google"
                  style={{ marginTop: 0 }}
                  onClick={onSignOut}
                >
                  Sign out
                </button>
              )}
            </div>
          ) : (
            <>
              <button type="button" className="login-google" onClick={handleGoogle}>
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              <div className="login-divider" aria-hidden="true">
                <span>or</span>
              </div>

              <form className="login-form" onSubmit={handleSubmit} noValidate>
                <div className="login-field">
                  <label htmlFor="login-email" className="login-label">
                    Email
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'login-email-err' : undefined}
                    className={`login-input${errors.email ? ' is-error' : ''}`}
                  />
                  {errors.email && (
                    <p id="login-email-err" className="login-err" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="login-field">
                  <label htmlFor="login-password" className="login-label">
                    Password
                  </label>
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? 'login-password-err' : undefined}
                    className={`login-input${errors.password ? ' is-error' : ''}`}
                  />
                  {errors.password && (
                    <p id="login-password-err" className="login-err" role="alert">
                      {errors.password}
                    </p>
                  )}
                </div>

                <button type="submit" className="login-submit">
                  Sign in
                </button>
              </form>
            </>
          )}

          {status && (
            <p className="login-status" role="status">
              {status}
            </p>
          )}
        </section>

        <p className="login-foot">Google Developer Groups Madurai · Open community</p>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg className="login-g" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC04" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}
