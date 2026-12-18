
/* eslint-disable @next/next/no-img-element */

export default function CharacterCard({ character }) {
  return (
    <article className="rounded-xl border border-[#343a45] bg-[#202630] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a76a] hover:shadow-xl">

      <div className="aspect-square overflow-hidden bg-[#14171f] rounded-sm">
        {character.image ? (
          <img
            src={character.image}
            alt={character.name}
            loading="lazy"
            className="w-full h-full object-cover object-top"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
        ) : null}

        <div
          style={{ display: character.image ? "none" : "flex" }}
          className="w-full h-full items-center justify-center text-gray-400"
        >
          No Image Available
        </div>
      </div>

      <h2 className="font-display text-2xl font-semibold text-[#f5f1e8] mt-6 mb-3">
        {character.name}
      </h2>

      <p className="text-[#c9a76a] text-base pb-3 border-b border-[#343a45]">
        House: {character.house || "Unknown"}
      </p>

      <div className="text-gray-300 text-sm space-y-3 mt-4">
        <p className="capitalize">
          Gender: {character.gender || "Unknown"}
        </p>

        <p className="capitalize">
          Species: {character.species || "Unknown"}
        </p>
      </div>

    </article>
  );
}
