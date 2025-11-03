// src/app/pokemon/SearchFormClient.tsx
'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchFormClient() {
  const [value, setValue] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = value.trim().toLowerCase();
    if (!name) return;
    router.push(`/pokemon/${encodeURIComponent(name)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar por nombre (ej: bulbasaur)"
        className="border px-3 py-2 rounded"
        aria-label="Buscar Pokémon"
      />
      <button type="submit" className="px-3 py-2 bg-gray-200 rounded">Ir</button>
    </form>
  );
}
