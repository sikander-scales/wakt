import { ImageResponse } from 'next/og';

export const alt = 'Wakt: AI Planner & Alarm';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#000', color: '#f4f4f2', padding: 90 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
          <div style={{ width: 84, height: 84, borderRadius: 22, background: '#f4f4f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 46, height: 46, borderRadius: 23, border: '7px solid #000', display: 'flex' }} />
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, marginLeft: 24 }}>Wakt</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, display: 'flex' }}>The planner that actually wakes you up.</div>
        <div style={{ fontSize: 34, color: '#9a9aa3', marginTop: 36, display: 'flex' }}>AI coach. Real alarms. Share your schedule with a link.</div>
        <div style={{ position: 'absolute', right: -120, bottom: -120, width: 420, height: 420, borderRadius: 210, background: 'rgba(255,93,93,0.35)', display: 'flex' }} />
      </div>
    ),
    size
  );
}
