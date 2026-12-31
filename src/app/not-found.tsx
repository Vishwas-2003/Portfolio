import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold">This page doesn&apos;t exist</h1>
      <Link href="/" className="btn mt-8">Back to the portfolio</Link>
    </div>
  );
}
