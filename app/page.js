import { PlayButton } from '../components/Chrome';
import { AlarmPhone, ChatMock, ShareMock, TodayPhone } from '../components/Mock';

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="none" stroke="#2c2c32" /><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#7be0ae" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const List = ({ items }) => (
  <ul className="ticks">
    {items.map((t) => (
      <li key={t}><Check />{t}</li>
    ))}
  </ul>
);

const FAQ = [
  ['Is Wakt free?', 'Yes, it is free to start. Fair daily limits apply to the AI coach, and a paid plan for heavy AI use may come later. Your reminders and alarms always work.'],
  ['Will the critical alarm ring on silent?', 'On Android, yes. It plays on the alarm volume, which is separate from ringer and silent mode, and it keeps the volume up while it rings. Some phones need a one-time setup (allow alarms and full-screen alerts, and remove battery restrictions). Wakt shows you exactly where to tap.'],
  ['What does the AI see?', 'Your reminders, your done and skipped history for the last two weeks, and a few short facts it remembers, like your wake-up time. Not your contacts, location or other apps. Requests go through our server, and you can delete what it remembers at any time.'],
  ['Do I need an account?', 'No. Reminders and alarms work on their own, even offline. An account adds cloud backup, the AI coach and share links.'],
  ['Can I delete my data?', 'Yes, from the Account tab: delete all reminders, clear the AI chat, delete everything, or delete your account for good.'],
  ['What about iPhone?', 'Wakt is Android first. There is no iPhone version yet.'],
];

export default function Home() {
  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="hero wrap">
        <div className="hero-copy rise">
          <h1>
            <span>The planner that</span> actually wakes you up.
          </h1>
          <p className="lead">
            Wakt turns your day into reminders at three volumes, all the way up to a real alarm clock that rings on silent. An AI coach learns what you skip and fixes your plan.
          </p>
          <div className="cta-row">
            <PlayButton />
            <a className="btn ghost" href="#how">See how it works</a>
          </div>
          <p className="fine">Free to start. Works offline. Android first.</p>
        </div>
        <div className="hero-art">
          <div className="glow" />
          <div className="p1"><TodayPhone /></div>
          <div className="p2"><AlarmPhone /></div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- volumes */}
      <section id="features" className="sec wrap">
        <div className="sec-head">
          <h2>Not every reminder deserves the same volume.</h2>
          <p className="dim">Choose how loud each one is. Wakt handles the rest.</p>
        </div>
        <div className="levels">
          <article className="lv simple">
            <div className="lv-ico">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12h4l3-8 4 16 3-8h6" /></svg>
            </div>
            <h3>Simple</h3>
            <p>A quiet buzz in your pocket. For small nudges like drinking water or stretching.</p>
          </article>
          <article className="lv bell">
            <div className="lv-ico">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 004 0" /></svg>
            </div>
            <h3>Bell</h3>
            <p>A proper ring with sound and vibration. For routines you care about, like study time or the gym.</p>
          </article>
          <article className="lv critical">
            <div className="lv-ico">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 7v6M12 17h.01" /></svg>
            </div>
            <h3>Critical</h3>
            <p>A full-screen alarm that takes over the lock screen, rings on the alarm volume even when your phone is on silent, and keeps going until you answer. For exams, flights and early mornings.</p>
            <p className="fine">Needs a one-time setup in Android settings. Wakt walks you through it.</p>
          </article>
        </div>
      </section>

      {/* ---------------------------------------------------------------- AI */}
      <section id="ai" className="sec wrap split">
        <div className="split-copy">
          <h2>A coach that reads your habits, not just your words.</h2>
          <p className="dim">
            Wakt looks at your last two weeks: what you finished, what you skipped, what keeps slipping. Then it suggests a better time, a lighter version or a cleaner plan.
          </p>
          <List items={[
            'Plans a whole day from one sentence',
            'Spots habits you keep skipping and fixes the timing',
            'Remembers things like your wake-up time, and you can delete them',
            'Never changes anything without your tap',
          ]} />
        </div>
        <ChatMock />
      </section>

      {/* ---------------------------------------------------------------- share */}
      <section id="share" className="sec wrap split flip">
        <ShareMock />
        <div className="split-copy">
          <h2>Send your plan with a link.</h2>
          <p className="dim">
            Share everything, only your daily routine, or just your dates. Friends open it in the browser and copy what they like into their own Wakt.
          </p>
          <List items={[
            'Notes stay private unless you include them',
            'Switch a link off whenever you want',
            'Alarm levels arrive softened, so nobody else decides how loud your phone rings',
          ]} />
        </div>
      </section>

      {/* ---------------------------------------------------------------- control */}
      <section className="sec wrap">
        <div className="trio">
          <div><h3>Backed up</h3><p className="dim">Log in on a new phone and your schedule is back, reminders included.</p></div>
          <div><h3>Works offline</h3><p className="dim">Reminders live on your phone, so they ring with no signal at all.</p></div>
          <div><h3>You stay in control</h3><p className="dim">Delete all reminders, clear the chat, wipe everything or delete your account, in two taps.</p></div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- how */}
      <section id="how" className="sec wrap how">
        <div className="sec-head">
          <h2>Three steps. Then it runs itself.</h2>
        </div>
        <ol className="steps">
          <li><div className="node"><s /></div><div><h3>Tell Wakt your day</h3><p className="dim">Type &ldquo;wake at 6, gym, study three hours&rdquo; or add reminders by hand.</p></div></li>
          <li><div className="node"><s /></div><div><h3>Choose the volume</h3><p className="dim">Quiet, bell or critical alarm, for every single reminder.</p></div></li>
          <li><div className="node"><s /></div><div><h3>Mark it done, or skip it</h3><p className="dim">Wakt learns what works for you and keeps improving the plan.</p></div></li>
        </ol>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section id="faq" className="sec wrap faq">
        <div className="sec-head"><h2>Questions</h2></div>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p className="dim">{a}</p>
          </details>
        ))}
      </section>

      {/* ---------------------------------------------------------------- final cta */}
      <section className="wrap">
        <div className="band">
          <h2>Make tomorrow impossible to sleep through.</h2>
          <PlayButton big />
        </div>
      </section>
    </>
  );
}
