type Message = {
  speaker: "user" | "ai";
  text: string;
};

export default function TranscriptPanel({ messages }: { messages: Message[] }) {
  return (
    <div className="bg-white p-4 text-black rounded-xl max-h-[420px] overflow-y-auto">
      {messages.length === 0 && (
        <p className="text-gray-400 text-center mt-20">
          Conversation will appear here
        </p>
      )}

      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`mb-3 ${
            msg.speaker === "user" ? "text-right" : "text-left"
          }`}
        >
          <span
            className={`inline-block px-3 py-2 rounded-lg max-w-[85%] ${
              msg.speaker === "user"
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {msg.text}
          </span>
        </div>
      ))}
    </div>
  );
}
