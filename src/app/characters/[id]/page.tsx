// src/app/characters/[id]/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '../styles.module.css';
import type { RMCharacter } from '@/types/rick';

type ParamsShape = { id: string };
type Props = { params: ParamsShape | Promise<ParamsShape> };

async function fetchCharacterById(id: string): Promise<RMCharacter | null> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${encodeURIComponent(id)}`, { next: { revalidate: 864000 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Error fetching character: ${res.status}`);
  return res.json();
}

export default async function CharacterPage({ params }: Props) {
  const { id } = (await params) as ParamsShape;
  const char = await fetchCharacterById(id);
  if (!char) return notFound();

  return (
    <div className={styles.container}>
      <div style={{ marginBottom: 12 }}>
        <Link href="/characters" style={{ color: 'var(--muted)' }}>&larr; Volver</Link>
      </div>

      <div className={styles.detailWrap}>
        <div className={styles.detailLeft}>
          <div className={styles.imgFrame} style={{ height: '100%' }}>
            <Image src={char.image} alt={char.name} width={720} height={720} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
          </div>
        </div>

        <div className={styles.detailRight}>
          <h1 style={{ fontSize: 28, margin: 0, fontWeight: 800 }}>{char.name}</h1>
          <div style={{ color: 'var(--muted)', marginTop: 6 }}>#{char.id} • {char.species} • <strong style={{ color: '#fff' }}>{char.status}</strong></div>

          <div style={{ marginTop: 18 }}>
            <div className={styles.block}>
              <h3>Información</h3>
              <div style={{ color: 'var(--muted)' }}>
                <div><strong>Type:</strong> {char.type || '—'}</div>
                <div><strong>Gender:</strong> {char.gender}</div>
                <div><strong>Origin:</strong> {char.origin?.name}</div>
                <div><strong>Location:</strong> {char.location?.name}</div>
                <div><strong>Episodios:</strong> {char.episode.length}</div>
              </div>
            </div>

            <div className={styles.block}>
              <h3>Enlace API</h3>
              <a href={char.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>{char.url}</a>
            </div>
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
            <button style={{ background: 'var(--accent)', color: '#fff', padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer' }}>Favorito</button>
            <Link href={`/characters/${char.id}`} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.04)' }}>Recargar</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
