import '@/app/globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-800">
        <Navbar />
        <main className="">{children}</main>
        <Footer />
      </body>
    </html>
  );
}