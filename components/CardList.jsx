
"use client";

import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

export default function CardList() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [house, setHouse] = useState("All");

  useEffect(() => {
    async function fetchCharacters() {
      try {
        const response = await fetch(
          "https://hp-api.onrender.com/api/characters"
        );

        if (!response.ok) {
          throw new Error("Unable to load characters.");
        }

        const data = await response.json();
        setCharacters(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter(
    (character) =>
      house === "All" || character.house === house
  );

  if (loading) {
    return (
      <p className="text-center text-[#c9a76a] py-16">
        Loading characters...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-400 py-16">
        {error}
      </p>
    );
  }

  return (
    <section id="characters">

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

        <p className="text-gray-400 text-sm">
          Showing {filteredCharacters.length} characters
        </p>

        <div className="flex items-center gap-3">
          <label htmlFor="house" className="text-[#c9a76a]">
            Filter by House:
          </label>

          <select
            id="house"
            value={house}
            onChange={(event) => setHouse(event.target.value)}
            className="bg-[#202630] border border-[#343a45] rounded-lg px-4 py-2 text-white"
          >
            <option value="All">All Houses</option>
            <option value="Gryffindor">Gryffindor</option>
            <option value="Slytherin">Slytherin</option>
            <option value="Ravenclaw">Ravenclaw</option>
            <option value="Hufflepuff">Hufflepuff</option>
          </select>
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCharacters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
          />
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <p className="text-center text-gray-400 py-12">
          No characters found.
        </p>
      )}

    </section>
  );
}
