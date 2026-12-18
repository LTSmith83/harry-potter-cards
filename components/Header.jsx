
export default function Header() {
  return (
    <header className="bg-[#1a1a2e] text-white px-8 py-5 border-b-2 border-[#c9a227]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#c9a227]">
          Harry Potter Archive
        </h1>

        <nav>
          <a href="/" className="hover:text-[#c9a227]">
            Home
          </a>
        </nav>
      </div>
    </header>
  );
}
