import './globals.css';

export const metadata = {
  title: 'Task Management System',
  description: 'Manage tasks with auth, search, filters, and refresh token support.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
