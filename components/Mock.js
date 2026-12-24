// Pure HTML and CSS illustrations of the app. They are decorative, so screen readers skip them.
const Chip = ({ level, children }) => <span className={`mchip ${level}`}>{children}</span>;

export function TodayPhone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="scr">
        <div className="m-date">Thursday, 24 December</div>
        <div className="m-title">Good evening, Sara</div>

        <div className="m-stats">
          <div className="m-cells">
            <div><b className="c-done">3</b><span>Done</span></div>
            <div><b className="c-skip">1</b><span>Skipped</span></div>
            <div><b>1</b><span>Due now</span></div>
            <div><b className="c-up">2</b><span>Upcoming</span></div>
          </div>
          <div className="m-bar"><i style={{ flex: 3, background: '#7be0ae' }} /><i style={{ flex: 1, background: '#8a8a93' }} /><i style={{ flex: 1, background: '#f4f4f2' }} /><i style={{ flex: 2, background: '#2c2c32' }} /></div>
        </div>

        <div className="m-tl">
          <div className="m-row done"><em>6:00 AM</em><u><s /></u><div><b>Wake up</b></div></div>
          <div className="m-row done"><em>8:00 AM</em><u><s /></u><div><b>Revise chemistry</b></div></div>
          <div className="m-row skip"><em>6:30 PM</em><u><s /></u><div><b>Gym</b></div></div>
          <div className="m-row due">
            <em>7:00 PM</em><u><s /></u>
            <div className="m-card">
              <b>Evening walk</b>
              <Chip level="bell">Bell</Chip>
              <div className="m-act"><span className="m-btn solid">Done</span><span className="m-btn">Skip</span></div>
            </div>
          </div>
          <div className="m-now"><em>7:05 PM</em><u><s /></u><hr /><small>now</small></div>
          <div className="m-row"><em>9:00 PM</em><u><s className="crit" /></u><div><b>Exam revision</b><br /><Chip level="critical">Critical</Chip></div></div>
          <div className="m-row last"><em>10:30 PM</em><u><s className="simple" /></u><div><b>Wind down</b><br /><Chip level="simple">Simple</Chip></div></div>
        </div>
      </div>
    </div>
  );
}

export function AlarmPhone() {
  return (
    <div className="phone alarm" aria-hidden="true">
      <div className="scr alarm-scr">
        <div className="ring-wrap">
          <i className="ring r1" />
          <i className="ring r2" />
          <div className="ring-core">!</div>
        </div>
        <div className="a-time">9:00 PM</div>
        <div className="a-date">Thursday, 24 December</div>
        <div className="a-title">Exam revision</div>
        <div className="a-note">Every day at 9:00 PM</div>
        <div className="a-btns">
          <span className="m-btn solid big">Done</span>
          <span className="m-btn big">Snooze 5 min</span>
          <span className="a-skip">Skip today</span>
        </div>
      </div>
    </div>
  );
}

export function ChatMock() {
  return (
    <div className="mock chat" aria-hidden="true">
      <div className="bub me">I keep missing my morning gym. Fix it?</div>
      <div className="bub ai">You skipped Gym 6 of the last 9 mornings, but finished 8 of 9 evening tasks. Evenings suit you better.</div>
      <div className="sug">
        <div className="sug-main">
          <small>Change to 7:00 PM</small>
          <b>Gym</b>
          <p>You rarely skip evening reminders.</p>
          <div><Chip level="bell">Bell</Chip><span className="mchip plain">Every day</span></div>
        </div>
        <span className="m-btn solid">Update</span>
      </div>
      <div className="m-input"><span>Tell Wakt what your day looks like</span><i>&uarr;</i></div>
      <div className="cap">Sample conversation</div>
    </div>
  );
}

export function ShareMock() {
  return (
    <div className="mock share" aria-hidden="true">
      <div className="linkpill"><span className="lk">&#128279;</span><span>wakt.app/s/4f9c2a71e0b3d8a65c12</span></div>
      <div className="sh-card">
        <div className="sh-head"><div className="avatar">S</div><div><b>Sara&rsquo;s schedule</b><small>4 items</small></div></div>
        <div className="sh-row"><em>6:00 AM</em><b>Wake up</b><Chip level="bell">Bell</Chip></div>
        <div className="sh-row"><em>7:00 PM</em><b>Evening walk</b><Chip level="bell">Bell</Chip></div>
        <div className="sh-row"><em>9:00 PM</em><b>Exam revision</b><Chip level="bell">Bell</Chip></div>
        <div className="sh-row"><em>10:30 PM</em><b>Wind down</b><Chip level="simple">Simple</Chip></div>
        <div className="m-btn solid wide">Add 4 to my schedule</div>
      </div>
      <div className="cap">What a friend sees</div>
    </div>
  );
}
