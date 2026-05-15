import Link from 'next/link';
import './globals.css'; // Kekalkan import css utama ni

export const metadata = {
  title: 'Portfolio Ariff',
  description: 'Binaan menggunakan Next.js dan Tailwind CSS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen flex flex-col justify-between">
        
        {/* 1. KOD NAVBAR GLOBAL */}
        <nav className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            {/* Logo / Nama */}
            <Link href="/" className="text-xl font-bold text-indigo-400 hover:text-indigo-300">
              Ariff.dev
            </Link>
            
            {/* Menu Links */}
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Utama
              </Link>
              <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
                Projek
              </Link>
            </div>
          </div>
        </nav>

        {/* 2. Di sinilah semua page kau (home & projects) akan dipaparkan */}
        <main className="flex-grow">
          {children}
        </main>

        {/* 3. KOD FOOTER GLOBAL */}
        <footer className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Ariff.dev. Hak Cipta Terpelihara.
        </footer>

      </body>
    </html>
  );
}