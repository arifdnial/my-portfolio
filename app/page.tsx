// 1. Guna 'import' untuk bawa masuk fungsi Link dari Next.js
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">Hai, Aku [Ariff Danial Bin Rusli] 👋</h1>
      <p className="text-xl mt-4 text-gray-400">Selamat datang ke portfolio Next.js pertama aku.</p>
      
      {/* 2. Ini butang suci untuk lompat ke page projects */}
      <Link 
        href="/projects" 
        className="mt-6 px-6 py-3 bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-200"
      >
        Tengok Projek Aku ➔
      </Link>
    </main>
  );
}