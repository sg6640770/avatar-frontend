"use client";

import { useEffect, useRef } from "react";

type Props = {
  speaking: boolean;
};

export default function SimliAvatar({ speaking }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const interval = setInterval(() => {
      if ((window as any).Simli) {
        clearInterval(interval);

        const Simli = (window as any).Simli;

        const avatar = new Simli.Avatar({
          apiKey: process.env.NEXT_PUBLIC_SIMLI_API_KEY,
          avatarId: "7c7f5389-a78a-43d9-86c0-e55a91dfb73e",
          faceId: "cace3ef7-a4c4-425d-a8cf-a5358eb0c427",
          container: containerRef.current,
          autoplay: true,
        });

        avatar.mount();
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
   <div className="relative bg-black rounded-lg h-full w-full overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />

      {!speaking && (
        <div className="absolute inset-0 flex items-center justify-center text-white opacity-50">
          AI Listening
        </div>
      )}
    </div>
  );
}
