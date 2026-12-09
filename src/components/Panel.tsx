import type { ReactNode } from 'react';
export default function Panel({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <section className={'panel ' + className}><h2>{title}</h2>{children}</section>;
}
