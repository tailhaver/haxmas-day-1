import Image from "next/image";

type JollyOrpheusClickProps = {
  onMouseDown: () => void;
  onMouseUp: () => void;
}

export default function JollyOrpheusClick({onMouseDown, onMouseUp}: JollyOrpheusClickProps) {
  return (
    <button onMouseDown={onMouseDown} onMouseUp={onMouseUp} className="hover:scale-105 active:scale-95 transition-transform duration-50 ease animate-pulse">
      <Image src="/jollyorph.png" width={512} height={512} alt="Jolly Orpheus" className="motion-safe:animate-spin motion-safe:[animation-duration:20s]"></Image>
    </button>
  )
}