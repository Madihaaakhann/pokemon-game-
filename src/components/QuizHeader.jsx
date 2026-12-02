import { useContext } from "react";
import PokeContext from "../context/PokeContext";

export default function QuizHeader() {

  const { questions } = useContext(PokeContext)

  return (
    <header className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#FFFDF9] sm:text-sm">
        <span>QUESTION {questions} / 10</span>
        <span className="text-[#FFE4E6]/80">{questions * 10}%</span>
      </div>
      {/* <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuenow={1}
        aria-valuemin={1}
        aria-valuemax={10}
        className="h-2.5 w-full overflow-hidden rounded-full border border-[#FFE4E6]/45 bg-[#1D2128]"
      >
        <div className="h-full w-[10%] origin-left scale-x-100 rounded-full bg-[#38BDF8] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:starting:scale-x-0" />
      </div> */}
    </header>
  );
}
