import { getShared, site } from '../../../lib/supabase';
import { LEVELS, shortDate, t12 } from '../../../lib/format';

export const dynamic = 'force-dynamic'; // always fresh: people can change or revoke a link at any time

export async function generateMetadata({ params }) {
  const { token } = await params;
  const { data } = await getShared(token);
  const title = data ? `${data.owner}'s schedule | Wakt` : 'Shared schedule | Wakt';
  const description = data
    ? `${data.items.length} item${data.items.length === 1 ? '' : 's'}. Open in Wakt to add them to your own schedule.`
    : 'A schedule shared on Wakt.';
  return { title, description, robots: { index: false, follow: false }, openGraph: { title, description } };
}

const MESSAGES = {
  config: 'This site is not set up yet. The owner needs to add the Supabase environment variables.',
  invalid: 'This link is not valid.',
  gone: 'This link is not active any more.',
  server: 'Could not load this schedule right now. Try again in a moment.',
};

export default async function SharedSchedule({ params }) {
  const { token } = await params;
  const { data, error } = await getShared(token);

  if (!data) {
    return (
      <div className="page">
        <h1>Shared schedule</h1>
        <p className="dim">{MESSAGES[error] || MESSAGES.server}</p>
        <div className="share-cta">
          <a className="btn ghost" href="/">What is Wakt?</a>
        </div>
      </div>
    );
  }

  const n = data.items.length;
  return (
    <div className="page">
      <div className="share-head">
        <div className="avatar">{(data.owner || '?').trim().charAt(0).toUpperCase()}</div>
        <div>
          <h1 style={{ marginBottom: 2 }}>{data.owner}&rsquo;s schedule</h1>
          <p className="dim">{n} {n === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      {data.items.map((i) => (
        <div className={`s-item ${i.level}`} key={i.id}>
          <div className="s-time">{t12(i.time)}</div>
          <div>
            <div className="s-title">{i.title}</div>
            {i.note && <div className="dim">{i.note}</div>}
            <span className="chip">{LEVELS[i.level] || 'Bell'}</span>
            <span className="chip">{i.kind === 'daily' ? 'Every day' : shortDate(i.date)}</span>
          </div>
        </div>
      ))}

      <div className="share-cta">
        <a className="btn" href={`wakt://share/${token}`}>Open in Wakt</a>
        {site.play && <a className="btn ghost" href={site.play}>Get the app</a>}
      </div>
      <p className="fine" style={{ marginTop: 18 }}>
        Button not working? In Wakt open Account and paste this code under Sharing:
        <br />
        <code>{token}</code>
      </p>
    </div>
  );
}
