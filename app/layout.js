
import './globals.css';
import { ReduxProvider } from '@/lib/redux/provider';

export const metadata = {
  title: 'Image-Fetch-App',
  description: 'Login with JWT and Image Gallery',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}