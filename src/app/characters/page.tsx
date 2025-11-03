// src/app/characters/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import styles from './styles.module.css';
import type { RMCharactersResponse, RMCharacter } from '@/types/rick';

async function getCharacters() {
    const res = await fetch('https://rickandmortyapi.com/api/character/?page=1', { cache: 'force-cache' });
    if (!res.ok) throw new Error('Error fetching characters');
    return res.json() as Promise<RMCharactersResponse>;
}

export default async function CharactersPage() {
    let data: RMCharactersResponse | null = null;
    try {
        data = await getCharacters();
    } catch (e) {
        console.error(e);
    }
    const characters: RMCharacter[] = data?.results ?? [];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.brand}>
                    <div className={styles.logo} aria-hidden />
                    <div>
                        <div className={styles.title}>Rick & Morty — Characters</div>
                        <div className={styles.subtitle}>Interactive search • SSG-like list</div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                    {/* optionally insert <SearchClient /> here if you want the client search in header */}
                    <Link href="/characters" style={{ color: 'var(--muted)' }}>Explore</Link>
                </div>
            </header>

            <section className={styles.grid} role="list">
                {characters.map((c) => (
                    <Link key={c.id} href={`/characters/${c.id}`} className={styles.card} role="listitem" aria-label={c.name}>
                        <div className={styles.imgFrame}>
                            <Image src={c.image} alt={c.name} width={600} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                        </div>

                        <div className={styles.cardBody}>
                            <div className={styles.name}>{c.name}</div>
                            <div className={styles.meta}>{c.species} • {c.gender}</div>

                            <div className={styles.rowBetween}>
                                <span className={styles.badge}>#{String(c.id).padStart(3, '0')}</span>
                                <span style={{ color: 'var(--muted)', fontSize: 13 }}>{c.status}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </section>
        </div>
    );
}
