import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70dvh] flex-col items-start justify-center py-20">
      <h1 className="text-hero">This page doesn’t exist</h1>
      <p className="mt-5 max-w-[50ch] text-muted">The link may be old, or the address may have a typo.</p>
      <ButtonLink href="/" className="mt-8">
        Go to the homepage
      </ButtonLink>
    </section>
  );
}
