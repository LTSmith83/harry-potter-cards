
export default function Header() {
  return (
    <header className="bg-[#202630]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">

        <a
          href="/"
          className="font-display text-xl sm:text-2xl font-bold text-[#c9a76a] uppercase"
        >
          Harry Potter
        </a>

        <nav className="flex gap-5 sm:gap-10 text-sm">
          <a
            href="/"
            className="text-gray-300 hover:text-[#c9a76a] transition-colors"
          >
            Home
          </a>

          <a
            href="/#characters"
            className="text-[#c9a76a] hover:text-white transition-colors"
          >
            Characters
          </a>
        </nav>

      </div>
    </header>
  );
}
