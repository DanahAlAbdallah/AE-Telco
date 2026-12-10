"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});
export default function GlobeLoader() {
  return <Globe />;
}
