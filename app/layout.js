import './globals.css';
import SessionProvider from './SessionProvider';
import ChatWidget from '../components/ChatWidget';
import ThemeProvider from '../components/ThemeProvider';
import ThemeToggle from '../components/ThemeToggle';

export const metadata = {
  title: 'SourceKode — AI-Powered Client Onboarding',
  description: 'Experience seamless client onboarding powered by Agentic AI. Register, track status, and get instant support from our 24/7 virtual assistant.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SessionProvider>
          <ThemeProvider>
            {/* Global theme toggle - fixed top right */}
            <div style={{
              position: 'fixed',
              top: '14px',
              right: '90px',
              zIndex: 99998,
            }}>
              <ThemeToggle />
            </div>
            {children}
            <ChatWidget />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
