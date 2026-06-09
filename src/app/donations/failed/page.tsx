export default function DonationFailedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-zinc-900 p-10 rounded-2xl text-center shadow-xl">
        <h1 className="text-4xl font-bold text-red-400 mb-4">
          Payment Failed ❌
        </h1>

        <p className="text-zinc-300 mb-6">
          Your donation was cancelled or failed.
        </p>

        <a
          href="/donations"
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-medium"
        >
          Try Again
        </a>
      </div>
    </div>
  );
}