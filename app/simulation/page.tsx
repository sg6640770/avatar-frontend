"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import LiveCall from "@/components/LiveCall";
import TranscriptPanel from "@/components/TranscriptPanel";
import Controls from "@/components/Controls";

import { getLiveKitToken } from "@/lib/livekit";
import { startRecording, stopRecording } from "@/lib/audioRecorder";
import { sendAudio } from "@/lib/api";

type Message = {
  speaker: "user" | "ai";
  text: string;
};

const BACKEND = process.env.NEXT_PUBLIC_API_BASE as string;
if (!BACKEND) {
  throw new Error("NEXT_PUBLIC_API_BASE is not defined");
}

export default function SimulationPage() {
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([]);
  const [recording, setRecording] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [evaluation, setEvaluation] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const [avatarVideoUrl, setAvatarVideoUrl] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const [livekit, setLivekit] = useState<any>(null);

  /* 🔗 LiveKit */
  useEffect(() => {
    getLiveKitToken().then(setLivekit);
  }, []);

  /* 🧠 INITIAL AVATAR */
  useEffect(() => {
    createAvatarVideo("Hello, How are you?");
  }, []);

  /* 🎭 CREATE AVATAR */
  const createAvatarVideo = async (text: string) => {
    setAvatarLoading(true);
    setAvatarVideoUrl(null);

    const res = await fetch(`${BACKEND}/api/did/talk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const { id } = await res.json();

    let videoUrl = "";
    while (!videoUrl) {
      const s = await fetch(`${BACKEND}/api/did/talk/${id}`);
      const data = await s.json();
      if (data.status === "done") videoUrl = data.result_url;
      else await new Promise((r) => setTimeout(r, 1500));
    }

    const videoRes = await fetch(
      `${BACKEND}/api/did/video?url=${encodeURIComponent(videoUrl)}`
    );

    const blob = await videoRes.blob();
    setAvatarVideoUrl(URL.createObjectURL(blob));
    setAvatarLoading(false);
  };

  /* 🎙 START */
  const handleStartRecording = async () => {
    await startRecording();
    setRecording(true);
  };

  /* ⏹ STOP */
  const handleStopRecording = async () => {
    setRecording(false);
    setLoading(true);

    const audioBlob = await stopRecording();
    const res = await sendAudio(audioBlob, sessionId || undefined);

    if (!sessionId && res.sessionId) {
      setSessionId(res.sessionId);
    }

    setMessages((m) => [
      ...m,
      { speaker: "user", text: res.humanText },
      { speaker: "ai", text: res.aiText },
    ]);

    await createAvatarVideo(res.aiText);
    setLoading(false);
  };

  /* ⛔ END SESSION */
  async function endSession() {
    if (!sessionId) {
      console.warn("No sessionId to evaluate");
      return;
    }

    try {
      setIsEvaluating(true);

      const res = await fetch(`${BACKEND}/api/session/end`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server error ${res.status}: ${text}`);
      }

      const data = await res.json();
      setEvaluation(data);
      console.log("Evaluation:", data);
    } catch (err) {
      console.error("End session failed:", err);
    } finally {
      setIsEvaluating(false);
    }
  }

  return (
    <main className="h-screen bg-gray-100 flex flex-col overflow-hidden">
      <header className="py-4">
        <h1 className="text-xl text-black lg:text-2xl font-bold text-center">
          Live AI Role-Play Simulation
        </h1>
      </header>

      <div className="flex flex-1 max-w-6xl mx-auto w-full gap-6 px-4 pb-4 overflow-hidden">
        <div className="flex flex-col w-1/2 h-full gap-4">
          <div className="flex-1 bg-black rounded-lg overflow-hidden">
            {livekit ? (
              <LiveCall token={livekit.token} url={livekit.url} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                Connecting video call...
              </div>
            )}
          </div>

          <div className="flex-1 bg-black rounded-lg overflow-hidden flex items-center justify-center">
            {avatarLoading && <p className="text-white text-sm">Processing avatar…</p>}
            {avatarVideoUrl && (
              <video
                src={avatarVideoUrl}
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            )}
            {!avatarLoading && !avatarVideoUrl && (
              <p className="text-white text-sm opacity-50">AI Avatar Ready</p>
            )}
          </div>
        </div>

        <div className="flex flex-col w-1/2 h-full gap-4">
          <div className="flex-1 bg-white rounded-lg border overflow-y-auto p-4">
            <TranscriptPanel messages={messages} />
          </div>

          <div className="bg-white rounded-lg border p-4 flex justify-center">
            <Controls
              recording={recording}
              onStart={handleStartRecording}
              onStop={handleStopRecording}
              onEnd={endSession}
              
            />

            {isEvaluating && (
              <p className="text-sm text-gray-500 text-center">
                Evaluating session…
              </p>
            )}
          </div>
        </div>
      </div>

      {loading && (
        <div className="pb-2 text-center text-sm text-gray-500">
          Listening & processing…
        </div>
      )}
    </main>
  );
}
