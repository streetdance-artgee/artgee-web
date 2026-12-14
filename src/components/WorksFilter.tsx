"use client";

import { useState } from "react";
import CueList from "./CueList";
import { works, workCategories, type WorkCategory } from "@/data/works";

export default function WorksFilter() {
  const [cat, setCat] = useState<WorkCategory | "전체">("전체");
  const tabs: (WorkCategory | "전체")[] = ["전체", ...workCategories];
  const list = cat === "전체" ? works : works.filter((w) => w.category === cat);
  return (
    <>
      <div className="tabs" role="group" aria-label="작품 분류">
        {tabs.map((t) => (
          <button key={t} type="button" className="tab" aria-pressed={cat === t} onClick={() => setCat(t)}>
            {t}
          </button>
        ))}
      </div>
      <CueList items={list} />
    </>
  );
}
