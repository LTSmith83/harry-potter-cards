
export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-16">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#c9a227] mb-4">
          Harry Potter Character Archive
        </h1>

        <p className="text-gray-300 text-lg">
          Explore the magical world of Harry Potter and discover
          your favorite characters.
        </p>
      </section>

      <section className="border-2 border-dashed border-[#c9a227]/50 rounded-xl p-16 text-center bg-[#1a1a2e]">
        <h2 className="text-2xl font-semibold text-[#c9a227] mb-4">
          Character Collection
        </h2>

        <p className="text-gray-400">
          Harry Potter character cards will be displayed here
          in Assignment 2.
        </p>
      </section>
    </div>
  );
}
