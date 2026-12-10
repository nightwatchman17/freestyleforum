import React from "react";
import Image from "next/image";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/assets/logo-emblem.png"
        alt=""
        width={36}
        height={32}
        className="h-8 w-auto"
        priority
      />
      <span className="font-display text-lg font-bold tracking-tight text-textPrimary">
        Freestyle<span className="text-textMuted">Forum</span>
      </span>
    </span>
  );
}
