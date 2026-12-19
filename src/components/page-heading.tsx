import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

export function PageHeading({ title, description, label, eyebrow = 'A WORLD OF POSSIBILITY', icon, color = 'pink' }: { title: string; description: string; label?: string; eyebrow?: string; icon?: ReactNode; color?: string }) {
  return <section className="page-hero"><div className="container"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight /><span aria-current="page">{label || title}</span></nav><div className="page-hero-row"><div><span className="eyebrow">{eyebrow}</span><h1>{title}<span className="heading-dot">.</span></h1><p>{description}</p></div>{icon && <div className={`page-hero-icon ${color}`}>{icon}</div>}</div></div></section>;
}
