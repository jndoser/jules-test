import QuoteDisplay from '@/components/QuoteDisplay';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm flex mb-8">
        <h1 className="text-3xl font-bold text-center w-full mb-4 lg:mb-0">Daily Stoic</h1>
      </div>

      <QuoteDisplay />

      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>Embrace the wisdom of the ancients.</p>
      </div>
    </main>
  );
}
