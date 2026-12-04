import Image from "next/image"
import { cn } from "@/lib/utils"

export default function UniversityLogo({
  src,
  name,
  className,
}: {
  src: string
  name: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#f4f1ea] p-1 sm:h-16 sm:w-16",
        className,
      )}
    >
      <Image
        src={src}
        alt={`${name} official logo`}
        width={64}
        height={64}
        className="h-full w-full object-contain"
        loading="lazy"
      />
    </div>
  )
}
