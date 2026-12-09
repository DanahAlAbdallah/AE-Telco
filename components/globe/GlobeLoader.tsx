"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => (
    <div className="h-[450px] w-full animate-pulse rounded-full bg-white/5" />
  ),
});

export default function GlobeLoader() {
  return <Globe />;
}
