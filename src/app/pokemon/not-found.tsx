// src/app/pokemon/not-found.tsx  (server component)
import Link from "next/link";
import SearchFormClient from "./SearchFormClient"; // componente cliente

export default function PokemonNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-yellow-50 to-yellow-100">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl text-gray-800">Pokémon no encontrado</h1>
        <p className="mt-2 text-gray-800">
          El Pokémon solicitado no existe o no está disponible.
        </p>

        <div className="mt-4 flex gap-2 items-center">
          <Link href="/pokemon" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition">
            Volver a la lista
          </Link>

          {/* Componente cliente que maneja la búsqueda */}
          <SearchFormClient />
        </div>

        <p className="mt-4 text-xs text-gray-800">
          Consejo: use nombres en minúsculas y sin espacios extras.
        </p>
      </div>
    </main>
  );
}
