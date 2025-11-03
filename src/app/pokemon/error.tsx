// src/app/pokemon/error.tsx
'use client';

import { useEffect } from 'react';

interface Props {
  error: Error;
  reset: () => void;
}

export default function PokemonError({ error, reset }: Props) {
  useEffect(() => {
    console.error('Error en /pokemon:', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-red-50 to-red-100">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-red-700">¡Ups! Ocurrió un error</h1>
        <p className="mt-2 text-gray-600">
          Algo falló al cargar la sección de Pokédex. Puedes intentar recargar o volver a la lista.
        </p>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-red-700 text-white rounded hover:bg-red-800 transition"
          >
            Reintentar
          </button>

          <a href="/pokemon" className="px-4 py-2 border rounded text-red-700 hover:bg-red-50 transition">
            Volver a la lista
          </a>

          <button
            onClick={() => {
              console.log('Stack trace:', error?.stack);
              alert('Stack trace copiado a la consola (ver DevTools).');
            }}
            className="px-3 py-2 border rounded text-sm"
          >
            Ver detalle (console)
          </button>
        </div>

        <footer className="mt-4 text-xs text-gray-500">
          <div>Tiempo: {new Date().toLocaleString()}</div>
        </footer>
      </div>
    </main>
  );
}
