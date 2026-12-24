import { resetPassword } from './actions';

export const metadata = { title: 'Reset password | Wakt', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Reset({ searchParams }) {
  const sp = await searchParams;
  const tokenHash = typeof sp.token_hash === 'string' ? sp.token_hash : '';
  const error = typeof sp.error === 'string' ? sp.error : '';

  if (!tokenHash) {
    return (
      <div className="page">
        <h1>Reset your password</h1>
        <p className="dim">Open this page from the link in your reset email. You can request one from the log in screen in the app.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Choose a new password</h1>
      {error && <p className="err">{error}</p>}
      <form action={resetPassword}>
        <input type="hidden" name="token_hash" value={tokenHash} />
        <input name="password" type="password" minLength={8} placeholder="New password (8+ characters)" autoComplete="new-password" required />
        <button className="btn" type="submit">
          Save password
        </button>
      </form>
    </div>
  );
}
