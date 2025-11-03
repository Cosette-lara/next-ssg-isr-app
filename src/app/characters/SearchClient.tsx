// src/app/characters/SearchClient.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { RMCharacter, RMCharactersResponse } from '@/types/rick';

export default function SearchClient() {
    const [q, setQ] = useState('');
    const [status, setStatus] = useState('');
    const [type, setType] = useState('');
    const [gender, setGender] = useState('');
    const [results, setResults] = useState<RMCharacter[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const t = setTimeout(async () => {
            if (!q && !status && !type && !gender) {
                setResults([]);
                setLoading(false);
                setError(null);
                return;
            }
            setLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams();
                if (q) params.append('name', q);
                if (status) params.append('status', status);
                if (type) params.append('type', type);
                if (gender) params.append('gender', gender);

                const res = await fetch(`https://rickandmortyapi.com/api/character/?${params.toString()}`, {
                    signal: controller.signal,
                    cache: 'no-store',
                });

                if (!res.ok) {
                    setResults([]);
                    setError('No se encontraron personajes');
                } else {
                    const data: RMCharactersResponse = await res.json();
                    setResults(data.results || []);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError') setError('Error en búsqueda');
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => { controller.abort(); clearTimeout(t); };
    }, [q, status, type, gender]);

    return (
        <div style={{ minWidth: 320 }}>
            <div style={{ display: 'flex', gap: 8 }}>
                <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="name" />
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="input">
                    <option value="">status</option>
                    <option value="alive">alive</option>
                    <option value="dead">dead</option>
                    <option value="unknown">unknown</option>
                </select>
            </div>

            <div style={{ marginTop: 8 }}>
                {loading && <div style={{ color: 'var(--muted)' }}>Buscando...</div>}
                {error && <div style={{ color: '#f87171' }}>{error}</div>}
                <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                    {results.map((r) => (
                        <Link key={r.id} href={`/characters/${r.id}`} className="card" style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8 }}>
                            <div style={{ width: 56, height: 56, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                                <Image src={r.image} alt={r.name} width={56} height={56} style={{ objectFit: 'cover' }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700 }}>{r.name}</div>
                                <div style={{ color: 'var(--muted)', fontSize: 12 }}>{r.species} • {r.gender}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

