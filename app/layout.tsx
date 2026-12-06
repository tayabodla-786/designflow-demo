import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'DESIGNFLOW | Drawing & Procurement Change Control', description: 'Understand the impact of technical revisions on procurement.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
