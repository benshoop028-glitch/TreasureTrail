import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

export function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const next = (location.state as { from?: string } | null)?.from ?? '/';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');

    try {
      await authService.signIn(String(form.get('email')), String(form.get('password')));
      navigate(next, { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  async function providerSignIn(provider: 'google' | 'apple') {
    setBusy(true);
    setError('');
    try {
      provider === 'google'
        ? await authService.signInWithGoogle()
        : await authService.signInWithApple();
      navigate(next, { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img src="/icon-192.png" alt="" />
        <h1>Welcome back</h1>
        <p>Sign in to save finds, build Trails, and post local sales.</p>

        {!authService.enabled && (
          <div className="notice">
            Firebase is not configured yet. The preview remains available, but live accounts are disabled.
          </div>
        )}

        <form onSubmit={submit}>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label>Password<input type="password" name="password" required autoComplete="current-password" /></label>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-wide" type="submit" disabled={busy || !authService.enabled}>
            {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>
        <button className="provider-button" disabled={busy || !authService.enabled} onClick={() => providerSignIn('google')}>
          Continue with Google
        </button>
        <button className="provider-button" disabled={busy || !authService.enabled} onClick={() => providerSignIn('apple')}>
          Continue with Apple
        </button>

        <p className="auth-switch">New to TreasureTrail? <Link to="/signup">Create an account</Link></p>
      </section>
    </main>
  );
}
