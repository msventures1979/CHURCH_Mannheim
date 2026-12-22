import type { Metadata } from "next";
import Image from "next/image";
import ActionGallery from "@/components/ActionGallery";
import CoworkingInquiry from "@/components/CoworkingInquiry";
import FadeIn from "@/components/FadeIn";
import FeatureList from "@/components/FeatureList";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { erdgeschoss as e } from "@/content/erdgeschoss";
import { actionPhotos } from "@/content/photos";
import { site } from "@/content/site";

// Mietersuche Erdgeschoss – nur gezielt verlinkt, nicht im Menü, nicht in der Sitemap.
const path = "/erdgeschoss";
const heroPhoto = actionPhotos[5]; // Blick durch die Tür in den Saal
const gallery = [0, 3, 6, 9, 2, 4].map((i) => actionPhotos[i]);

export const metadata: Metadata = {
  title: { absolute: e.meta.title },
  description: e.meta.description,
  alternates: { canonical: path },
  robots: { index: false, follow: false },
  openGraph: { title: e.meta.title, description: e.meta.description, url: path, images: [{ url: actionPhotos[0].src.src }] },
  twitter: { title: e.meta.title, description: e.meta.description, images: [actionPhotos[0].src.src] },
};

const eyebrowCls = "mb-6 text-sm uppercase tracking-widest text-primary";
const h2Cls = "text-balance font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl";

export default function ErdgeschossPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <header className="px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40 lg:px-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <p className={eyebrowCls}>{e.hero.eyebrow}</p>
            <h1 className="text-balance font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
              {e.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{e.hero.text}</p>
            <div className="mt-10">
              <a
                href="#anfrage"
                className="inline-block border border-foreground bg-foreground px-8 py-3 text-sm uppercase tracking-widest text-background transition-colors duration-300 hover:bg-transparent hover:text-foreground"
              >
                {e.hero.cta}
              </a>
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-border pt-8 md:grid-cols-4">
              {e.facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold text-foreground md:text-3xl">{f.value}</span>
                    <span className="mt-1 block text-xs uppercase tracking-widest text-muted-foreground">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-2">
            <Image src={heroPhoto.src} alt={e.hero.imageAlt} fill priority placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Raum */}
        <section className="section-padding border-t border-border">
          <FadeIn className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className={eyebrowCls}>{e.space.eyebrow}</p>
              <h2 className={h2Cls}>{e.space.headline}</h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                {e.space.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:pt-16">
              <FeatureList items={e.space.features} className="grid-cols-1 sm:grid-cols-2" />
            </div>
          </FadeIn>
        </section>

        {/* Bilder */}
        <section className="section-padding border-t border-border" aria-label="Eindrücke vom Erdgeschoss">
          <div className="mx-auto max-w-7xl">
            <ActionGallery photos={gallery} />
          </div>
        </section>

        {/* Wen wir suchen */}
        <section className="section-padding border-t border-border">
          <FadeIn className="mx-auto max-w-7xl">
            <p className={eyebrowCls}>{e.who.eyebrow}</p>
            <h2 className={h2Cls}>{e.who.headline}</h2>
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{e.who.text}</p>
            <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
              {e.who.points.map((p) => (
                <div key={p.title} className="bg-background p-8">
                  <h3 className="font-display text-xl font-bold text-foreground">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{p.text}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Haus & Konditionen */}
        <section className="section-padding border-t border-border bg-card">
          <FadeIn className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className={eyebrowCls}>{e.house.eyebrow}</p>
              <h2 className={h2Cls}>{e.house.headline}</h2>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">{e.house.text}</p>
            </div>
            <div>
              <p className={eyebrowCls}>{e.terms.eyebrow}</p>
              <h2 className={h2Cls}>{e.terms.headline}</h2>
              <dl className="mt-8 divide-y divide-border border-y border-border">
                {e.terms.items.map((t) => (
                  <div key={t.label} className="grid grid-cols-3 gap-4 py-4">
                    <dt className="text-xs uppercase tracking-widest text-muted-foreground">{t.label}</dt>
                    <dd className="col-span-2 text-base text-foreground">{t.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>
        </section>

        {/* Anfrage */}
        <section id="anfrage" className="section-padding scroll-mt-20 border-t border-border">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-24">
            <div>
              <p className={eyebrowCls}>{e.form.eyebrow}</p>
              <h2 className={h2Cls}>{e.form.headline}</h2>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">{e.form.text}</p>
              <p className="mt-10 text-sm text-muted-foreground">
                <span className="mb-1 block text-xs uppercase tracking-widest">Lieber direkt?</span>
                <a href={site.phoneHref} className="inline-block py-2 text-foreground hover:text-primary">{site.phone}</a>
                <br />
                <a href={`mailto:${site.email}`} className="inline-block py-2 text-foreground hover:text-primary">{site.email}</a>
              </p>
            </div>
            <div className="lg:col-span-2">
              <CoworkingInquiry form={e.form} interest={e.interest} idPrefix="eg" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
