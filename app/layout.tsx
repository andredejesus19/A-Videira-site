import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Igreja A Videira',
  description: 'Bem-vindo à Igreja A Videira. Uma comunidade de fé, propósito e transformação.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-poppins bg-gray-900">
        {children}
      </body>
    </html>
  );
}
