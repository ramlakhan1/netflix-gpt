export default function HeroSection() {
  return (
    <div
      className="relative min-h-screen bg-black w-full overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Bottom → top gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-transparent pointer-events-none" />

      {/* Top nav fade */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/90 to-transparent pointer-events-none" />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-90
      bg-[radial-gradient(60%_60%_at_50%_50%,rgba(0,0,0,0)_40%,rgba(0,0,0,0.45)_100%)]" />

      {/* Film grain */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'120\\' height=\\'120\\'><filter id=\\'noise\\'><feTurbulence baseFrequency=\\'0.9\\' numOctaves=\\'2\\' stitchTiles=\\'stitch\\'/><feColorMatrix type=\\'saturate\\' values=\\'0\\'/></filter><rect width=\\'100%\\' height=\\'100%\\' filter=\\'url(%23noise)\\' opacity=\\'0.03\\'/></svg>')] bg-repeat" />

      {/* NAVBAR */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-4">
        <img
          className="h-10"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />

        <div className="flex items-center gap-4 text-white text-sm">
          <button className="px-4 py-1 bg-red-600 rounded">Sign In</button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="relative z-20 max-w-3xl px-8 pt-40 pb-24">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-white">
          Unlimited movies, series, and GPT recommendations.
        </h1>

        <p className="mt-4 text-lg text-gray-200">
          Your personalized AI-powered movie assistant.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-white text-black px-6 py-3 rounded font-semibold shadow">
            Play
          </button>
          <button className="bg-white/20 border border-white/40 text-white px-6 py-3 rounded">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
