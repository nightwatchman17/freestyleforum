import React from "react";
import { siteConfig } from "@/config/site";

export default function Logo() {
  return (
    <span className="text-xl font-bold tracking-tight text-primaryBlue sm:text-2xl">
      {siteConfig.name}
    </span>
  );
}
