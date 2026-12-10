import { Button } from '@/components/section';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 text-center">
      <p className="text-[19px] font-semibold text-ink-2">Page not found</p>
      <h1 className="mt-3 text-[48px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[64px]">This aisle is empty.</h1>
      <p className="mt-4 text-[19px] text-ink-2">The page you’re looking for has moved or never existed.</p>
      <div className="mt-8">
        <Button href="/">Back to the home page</Button>
      </div>
    </section>
  );
}
