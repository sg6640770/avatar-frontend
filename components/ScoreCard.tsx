type EvaluationResult = {
  overallScore: number;
  scores: {
    objectionHandling: number;
    communication: number;
    productKnowledge: number;
    confidence: number;
    trustBuilding?: number;
  };
  finalVerdict: string;
};

type ScoreCardProps = {
  evaluation: EvaluationResult | null;
};

export default function ScoreCard({ evaluation }: ScoreCardProps) {
  if (!evaluation) return null;

  const { scores, finalVerdict, overallScore } = evaluation;

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-[480px]">
      <h2 className="text-xl text-black font-bold mb-2">
        Session Feedback
      </h2>

      <p className="text-sm text-gray-600 mb-4">
        Overall Score:{" "}
        <span className="font-semibold">{overallScore} / 10</span>
      </p>

      <ul className="mb-4 text-black space-y-2">
        <li>🧠 Objection Handling: {scores.objectionHandling} / 10</li>
        <li>💬 Communication: {scores.communication} / 10</li>
        <li>📘 Product Knowledge: {scores.productKnowledge} / 10</li>
        <li>🔥 Confidence: {scores.confidence} / 10</li>

        {scores.trustBuilding !== undefined && (
          <li>🤝 Trust Building: {scores.trustBuilding} / 10</li>
        )}
      </ul>

      <p
        className={`font-semibold ${
          overallScore >= 7
            ? "text-green-600"
            : overallScore >= 5
            ? "text-yellow-600"
            : "text-red-600"
        }`}
      >
        Verdict: {finalVerdict}
      </p>
    </div>
  );
}
