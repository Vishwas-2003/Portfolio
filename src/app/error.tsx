"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="container-page py-32">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <button type="button" onClick={reset} className="btn mt-8">Try again</button>
    </div>
  );
}
