import Link from "next/link";

export default function NotFound() { return <main className="not-found shell"><p className="eyebrow">404</p><h1>This project isn&apos;t here.</h1><p>The link may be out of date, but the work is still worth a look.</p><Link href="/" className="button-dark">Back to home</Link></main>; }
