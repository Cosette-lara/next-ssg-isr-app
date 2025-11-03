// src/app/characters/layout.tsx
import type { ReactNode } from 'react';

export default function CharactersLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      {/* opcional header específico para characters */}
      <div style={{ marginBottom: 20 }}>
        {/* puedes añadir breadcrumbs o subtítulos */}
      </div>
      {children}
    </section>
  );
}
