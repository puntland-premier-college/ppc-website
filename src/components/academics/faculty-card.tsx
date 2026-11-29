import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Props {
  name: string;
  description: string;
  image: string;
  href: string;
  meta: string;
  index: number;
}

/** Image-led faculty card used on the home page. */
export function FacultyCard({ name, description, image, href, meta, index }: Props) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-navy-950 text-white">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
        <span aria-hidden className="absolute top-4 left-4 font-serif text-sm text-white/80">0{index + 1}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-[0.14em] text-orange-300 uppercase">{meta}</p>
        <h3 className="mt-2 text-xl leading-snug font-semibold">
          <Link href={href} className="after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy-100">{description}</p>
        <ArrowUpRight aria-hidden className="mt-auto size-5 self-end pt-0 text-orange-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </article>
  );
}
