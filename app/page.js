
import CardList from "../components/CardList";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

      <section className="text-center mb-12">

        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#c9a76a] uppercase mb-5">
          Character Archive
        </h1>

        <p className="text-gray-300 text-base">
          Discover the characters of the wizarding world.
        </p>

      </section>

      <CardList />

    </div>
  );
}
