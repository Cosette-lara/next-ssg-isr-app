import Link from "next/link";
import { PokemonListResponse, SimplePokemon } from "@/types/pokemon";
import { IoAdd, IoGameController, IoList } from "react-icons/io5";
import { IoMdList } from "react-icons/io";
import Image from "next/image";

async function getPokemons(): Promise<SimplePokemon[]> {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151", {
    next: { revalidate: 86400 }, // Revalida cada 24 horas
  });

  if (!res.ok) throw new Error("Error al cargar pokémon");

  const data: PokemonListResponse = await res.json();

  return data.results.map((pokemon, index) => ({
    name: pokemon.name,
    id: index + 1,
  }));
}

export default async function PokemonList() {
  const pokemons = await getPokemons();

  return (
    <div className="py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
              <IoMdList size={36} /> Pokédex — Gen I
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Lista ISR de los primeros 151 pokémons — imágenes cargadas bajo demanda
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-white/6 px-3 py-2 rounded-lg text-sm text-white">
              <IoGameController /> Colección
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:scale-105 transition"
            >
              <IoAdd /> Nuevo
            </button>
          </div>
        </header>

        {/* Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {pokemons.map((pokemon) => (
            <Link
              key={pokemon.name}
              href={`/pokemon/${pokemon.name}`}
              className="group block"
              aria-label={`Ver detalle de ${pokemon.name}`}
            >
              <article className="h-full bg-white/95 dark:bg-white/95 rounded-2xl shadow-lg overflow-hidden transform transition hover:-translate-y-1">
                {/* Badge */}
                <div className="absolute z-10 ml-4 mt-4">
                  <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-lg">
                    #{pokemon.id.toString().padStart(3, "0")}
                  </span>
                </div>

                {/* Image area */}
                <div className="flex items-center justify-center p-6 bg-gradient-to-b from-white/90 to-white/80">
                  <div className="w-36 h-36 rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <Image
                      width={160}
                      height={160}
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
                      alt={pokemon.name}
                      className="object-contain"
                      priority={false}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-gray-800 capitalize text-center group-hover:text-indigo-600 transition-colors">
                    {pokemon.name}
                  </h2>
                  <p className="text-xs text-gray-500 text-center mt-2">Pokédex • Gen I</p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-gray-600">Ver detalle</span>
                    <span className="inline-block bg-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-md">
                      Ver →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}

