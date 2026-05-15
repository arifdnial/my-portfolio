import Link from 'next/link';

export default function Projects() {
  // 1. Ini data "olok-olok" (Mock Data). Bayangkan ini data yang kita tarik dari Supabase nanti.
  const senaraiProjek = [
    {
      id: 1,
      tajuk: "AI Smart Budget",
      deskripsi: "Aplikasi pengurusan kewangan pintar untuk bantu pengguna urus bajet bulanan.",
      tech: ["Next.js", "Supabase", "Tailwind CSS"],
    },
    {
      id: 2,
      tajuk: "Markaz al-Ghazali System",
      deskripsi: "Sistem pengurusan platform komuniti dan pendaftaran ahli.",
      tech: ["Laravel", "MySQL", "Bootstrap"],
    },
    {
      id: 3,
      tajuk: "Sistem Agihan Pakaian",
      deskripsi: "Sistem pentadbiran untuk mengurus jadual dan logistik agihan bantuan pakaian.",
      tech: ["PHP", "JavaScript", "MySQL"],
    }
  ];

  return (
    <div className="p-10 bg-gray-900 text-white min-h-screen">
      {/* Butang Kembali ke Home */}
      <Link href="/" className="text-sm text-indigo-400 hover:underline">
        ← Kembali ke Utama
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-2">Senarai Projek Aku 🚀</h1>
      <p className="text-gray-400 mb-8">Eksperimen dan sistem yang pernah aku bangunkan sepanjang pengajian.</p>
      
      {/* 2. Grid Layout: Susun kad mengikut saiz skrin (1 column untuk phone, 3 untuk laptop) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 3. Fungsi .map() untuk 'looping' data di atas jadi kad UI */}
        {senaraiProjek.map((projek) => (
          <div 
            key={projek.id} 
            className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-indigo-500 transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold mb-2 text-indigo-400">{projek.tajuk}</h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{projek.deskripsi}</p>
            </div>

            {/* Tempat letak tag teknologi */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {projek.tech.map((techName, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-gray-700/50 text-xs rounded-full text-gray-300 border border-gray-600"
                >
                  {techName}
                </span>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}