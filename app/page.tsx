"use client";

import dynamic from "next/dynamic";
import React from "react";

const Scene = dynamic(() => import("../components/Scene"), { ssr: false });

export default function Page() {
  return (
    <main style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      <Scene />
    </main>
  );
}
