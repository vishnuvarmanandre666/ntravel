import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell grid min-h-svh place-content-center justify-items-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold">This road leads nowhere.</h1>
      <Link href="/" className="btn btn-sun mt-8">Back to home</Link>
    </section>
  );
}
