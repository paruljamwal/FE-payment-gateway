export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-950 dark:ring-white/10">
        <h1 className="text-2xl font-semibold tracking-tight">Payment Gateway</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Phase 1 scaffold complete. Next we’ll build the payment form UI.
        </p>
      </main>
    </div>
  );
}
