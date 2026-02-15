import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[420px] text-center">
        <h1 className="text-2xl text-black font-bold mb-4">
          AI Sales Training Simulator
        </h1>

        <p className="text-gray-600 mb-6">
          Practice real parent & student conversations with AI
        </p>

        <Link
          href="/simulation"
          className="block bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Start Simulation
        </Link>
      </div>
    </main>
  );
}
