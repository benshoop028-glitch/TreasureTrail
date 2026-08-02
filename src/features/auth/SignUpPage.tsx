import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

export function SignUpPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password'));
    const confirmation = String(form.get('confirmation'));

    if (password !== confirmation) {
      setError('Passwords do not match.');
      return;
    }

    setBusy(true);
    setError('');

    try {
      await authService.signUp(
        String(form.get('email')),
        password,
        String(form.get('displayName')),
      );
      navigate('/', { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to create the account.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img src="/icon-192.png" alt="" />
        <h1>Join the hunt</h1>
        <p>Create your collector profile and start building Trails.</p>

        <form onSubmit={submit}>
          <label>Name<input name="displayName" required autoComplete="name" /></label>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label>Password<input type="password" name="password" required minLength={8} autoComplete="new-password" /></label>
          <label>Confirm password<input type="password" name="confirmation" required minLength={8} autoComplete="new-password" /></label>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-wide" type="submit" disabled={busy || !authService.enabled}>
            {busy ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
      </section>
    </main>
  );
}
