import { site } from '../../lib/supabase';

export const metadata = { title: 'Delete your account | Wakt' };

export default function DeleteAccount() {
  return (
    <div className="page">
      <h1>Delete your Wakt account</h1>
      <p className="dim">You can erase your account and everything in it at any time.</p>

      <h2>In the app (fastest)</h2>
      <ol>
        <li>Open Wakt and go to the Account tab.</li>
        <li>Scroll to Privacy and data and tap Delete my account.</li>
        <li>Confirm. Your account is erased immediately.</li>
      </ol>

      <h2>Without the app</h2>
      <p>
        Email{' '}
        {site.email ? <a href={`mailto:${site.email}?subject=Delete%20my%20account`}>{site.email}</a> : 'us'} from the address you signed up with,
        with the subject &ldquo;Delete my account&rdquo;. We delete it within 7 days and confirm by email.
      </p>

      <h2>What gets deleted</h2>
      <p>
        Your login, profile, schedule items, completion history, AI memory and every share link you created. Nothing is kept afterwards
        except routine server logs that expire automatically.
      </p>
    </div>
  );
}
