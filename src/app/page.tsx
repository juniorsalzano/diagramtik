import { redirect } from 'next/navigation';

/** Same entry behavior as mermaid.live: the editor lives at /edit. */
export default function Home() {
  redirect('/edit');
}
