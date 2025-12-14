'use client';
import Image from "next/image";
import JollyOrpheusClick from "@/components/JollyOrpheusClick";
import {useState} from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <div className="min-h-screen flex flex-col bg-[#4285f4]">
      <main className="flex min-h-screen flex-col items-center justify-between py-32 px-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className={"text-6xl self-center my-10"}>haxmas day 1!! yay!!!</h1>
          <p className={"text-3xl font-bold"}>squeaks: {count}</p>
          <JollyOrpheusClick onMouseDown={() => {setCount(count + 1); const audio = new Audio('squeak-press.mp3'); audio.play();}} onMouseUp={() => {const audio = new Audio('squeak-depress.mp3'); audio.play();}} />
        </div>
      </main>
    </div>
  );
}
