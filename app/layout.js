import '@fontsource-variable/sora';
import './globals.css';
import { Header, Footer } from '../components/Chrome';
import { baseUrl } from '../lib/site';

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: 'Wakt: AI Planner & Alarm', template: '%s' },
  description: 'The planner that actually wakes you up. Reminders at three volumes, a real alarm that rings on silent, an AI coach that learns your habits, and a link to share your schedule.',
  openGraph: { title: 'Wakt: AI Planner & Alarm', description: 'Reminders at three volumes, a real alarm clock, an AI coach and shareable schedules.', type: 'website', siteName: 'Wakt' },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#000000', colorScheme: 'dark' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
