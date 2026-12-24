import { site } from '../../lib/supabase';

export const metadata = { title: 'Privacy policy | Wakt' };

export default function Privacy() {
  return (
    <div className="page">
      <h1>Privacy policy</h1>
      <p className="dim">Last updated: December 2026</p>
      <p>
        <b>Template notice:</b> review this text, and have it checked if you can, before publishing. It must match what your app really does.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Account:</b> your email address, a display name and an encrypted password (handled by Supabase Auth).</li>
        <li><b>Your schedule:</b> reminder titles, notes, times, dates and alarm levels, and whether you marked each one done or skipped.</li>
        <li><b>AI messages:</b> what you type to the AI coach, together with your schedule and recent history so it can answer well, plus short facts it remembers about you (for example your wake-up time). You can delete these in the app.</li>
        <li><b>Share links:</b> links you create, and the schedule items they expose.</li>
      </ul>
      <p>We do not collect your location, contacts, photos or advertising ID, and the app contains no advertising or analytics trackers.</p>

      <h2>How we use it</h2>
      <p>To run the app: sync your schedule between devices, send reminders (reminders are scheduled on your phone), power the AI coach, and show shared schedules to people you give a link to.</p>

      <h2>Who processes it</h2>
      <ul>
        <li><b>Supabase</b> hosts our database and logins.</li>
        <li><b>Groq</b> processes AI requests. We send your message, your schedule and recent history. The request goes through our server, so the AI provider never sees your email.</li>
      </ul>
      <p>We do not sell your data.</p>

      <h2>Sharing</h2>
      <p>A share link shows the items you chose to anyone who has the link, until you turn it off in the app. Notes are hidden unless you include them.</p>

      <h2>Keeping and deleting data</h2>
      <p>
        Your data stays until you delete it. Delete your account in the app (Account, Privacy and data) or see{' '}
        <a href="/delete-account">how to delete your account</a>. Everything is erased.
      </p>

      <h2>Security</h2>
      <p>Data travels over encrypted connections and every user can only read their own rows in the database.</p>

      <h2>Children</h2>
      <p>Wakt is not aimed at children under 13.</p>

      <h2>Contact</h2>
      <p>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : 'Add CONTACT_EMAIL in your environment variables.'}</p>
    </div>
  );
}
