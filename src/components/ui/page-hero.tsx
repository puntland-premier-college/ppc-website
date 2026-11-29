import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "./container";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs: Crumb[];
  crumbsLabel: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

/** Interior page header: navy editorial band with breadcrumb and optional photo panel. */
export function PageHero({ eyebrow, title, text, crumbs, crumbsLabel, image, imageAlt = "", children }: PageHeroProps) {
  return (
    <section className="pattern-lines relative overflow-hidden bg-navy-900 text-white">
      <Container className={`relative grid grid-cols-1 gap-10 py-12 sm:py-16 ${image ? "lg:grid-cols-12 lg:items-center lg:py-20" : "lg:py-24"}`}>
        <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
          <Breadcrumbs items={crumbs} label={crumbsLabel} />
          <p className="eyebrow eyebrow-light mt-8">{eyebrow}</p>
          <h1 className="hero-in mt-4 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.5rem]">{title}</h1>
          {text ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">{text}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="absolute -top-4 -left-4 h-24 w-24 border-t-4 border-l-4 border-orange-500" aria-hidden />
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={image} alt={imageAlt} fill preload sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" />
            </div>
          </div>
        ) : null}
      </Container>
      <div aria-hidden className="h-1.5 bg-orange-500" />
    </section>
  );
}
