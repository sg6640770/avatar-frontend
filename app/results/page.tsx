import ScoreCard from "@/components/ScoreCard";

export default function ResultsPage() {
  const evaluation =
    typeof window !== "undefined"
      ? JSON.parse(sessionStorage.getItem("evaluation") || "null")
      : null;

  if (!evaluation) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>No evaluation data found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <ScoreCard evaluation={evaluation} />
    </main>
  );
}
