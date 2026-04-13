"use client";
import { cn } from "@/lib/utils";
import { type } from "os";
import { useState } from "react";

type karatType = "21k" | "22k" | "24k" | "18k";

interface props {
  karatvalue: karatType;
  setkaratvalue: (s: karatType) => void;
}
export default function Radios({ karatvalue, setkaratvalue }: props) {
  return (
    <>
      <div className="raido relative flex flex-row h-3/4 border-2 p-1 w-full border-bright-gold shadow-md shadow-dark-gold/50 rounded-lg">
        <label
          htmlFor="24k"
          className="relative h-full flex justify-center items-center text-2xl font-heading border-r-2 border-dark-gold z-10 w-1/4 cursor-pointer select-none"
        >
          24k
          <input
            id="24k"
            name="karat" // مرورگر می‌فهمه اینا یک گروهن
            type="radio"
            className="sr-only"
            checked={karatvalue === "24k"} // کنترل کامل با ری‌اکت
            onChange={() => setkaratvalue("24k")}
          />
        </label>

        <label
          htmlFor="22k"
          className="relative h-full flex justify-center items-center text-2xl font-heading border-r-2 border-dark-gold z-10 w-1/4 cursor-pointer select-none"
        >
          22k
          <input
            id="22k"
            name="karat"
            type="radio"
            className="sr-only"
            checked={karatvalue === "22k"}
            onChange={() => setkaratvalue("22k")}
          />
        </label>

        <label
          htmlFor="21k"
          className="relative h-full flex justify-center items-center text-2xl font-heading border-r-2 border-dark-gold z-10 w-1/4 cursor-pointer select-none"
        >
          21k
          <input
            id="21k"
            name="karat"
            type="radio"
            className="sr-only"
            checked={karatvalue === "21k"}
            onChange={() => setkaratvalue("21k")}
          />
        </label>

        <label
          htmlFor="18k"
          className="relative h-full flex justify-center items-center text-2xl font-heading border-dark-gold z-10 w-1/4 cursor-pointer select-none"
        >
          18k
          <input
            id="18k"
            name="karat"
            type="radio"
            className="sr-only"
            checked={karatvalue === "18k"}
            onChange={() => setkaratvalue("18k")}
          />
        </label>

        <div
          className={cn(
            "whichactive pointer-events-none w-1/4 absolute left-0 top-0 bg-bright-gold h-full transition-transform duration-300 rounded-lg shadow-md",
            karatvalue === "24k" ? "translate-x-0" : "",
            karatvalue === "22k" ? "translate-x-[100%]" : "",
            karatvalue === "21k" ? "translate-x-[200%]" : "",
            karatvalue === "18k" ? "translate-x-[300%]" : "",
          )}
        ></div>
      </div>
    </>
  );
}
