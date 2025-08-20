import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>HelpHub24/7</h1>
      <p>Your 24/7 AI-powered support assistant.</p>
      <button style={{ padding: '1rem', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px' }}>
        Subscribe £9.99/mo (Demo)
      </button>
      <nav style={{ marginTop: '2rem' }}>
        <Link href="/terms">Terms</Link> | <Link href="/privacy">Privacy</Link>
      </nav>
    </main>
  );
}
