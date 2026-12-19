import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return <section className="error-page"><span>404</span><h1>A different path is waiting.</h1><p>We couldn’t find that page, but there are plenty of possibilities ahead.</p><Link className="button button-red" href="/opportunities">Explore opportunities <ArrowRight size={17} /></Link></section>;
}
