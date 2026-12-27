import Image from "next/image";
import { PageHeader } from "@/components/AboutTeaser";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Reveal } from "@/components/Reveal";
import { WeddingInquiryButton } from "@/components/WeddingInquiryButton";
import { getWeddingPhotos } from "@/lib/photos.server";
import { pageMetadata } from "@/lib/seo";
import { isSquareConfigured } from "@/lib/square";

export const metadata = pageMetadata({
  title: "Wedding Flowers",
  description:
    "Garden-grown wedding flowers in Woodstock, NB. Bridal bouquets, party flowers, and arrangements from Front Porch Flowers for smaller weddings and next-year dates.",
  path: "/weddings",
});

const HOW_IT_WORKS = [
  {
    title: "Seasonal flowers",
    body: "Wedding flowers follow the garden, from late spring through early fall. Everyday bouquets are closed for winter; wedding requests for next year are open now.",
  },
  {
    title: "Tell me about the day",
    body: "Share your date, ribbon colour, and how many bridal bouquets, bridesmaid bouquets, or DIY buckets you need. I'll follow up by email.",
  },
  {
    title: "Local pickup",
    body: "Flowers are grown in my backyard in Bedell, just outside Woodstock. Pickup is local, so the blooms stay as fresh as the morning they were cut.",
  },
  {
    title: "Nature leads the palette",
    body: "I can't promise a specific stem. I can work in a soft palette or a bright one, using whatever is happiest in the garden that week.",
  },
] as const;

const WEDDING_OPTIONS = [
  {
    title: "Bridal bouquet",
    price: "$175",
    body: "Ribbon in cream, blush, or sage.",
  },
  {
    title: "Bridesmaid bouquet",
    price: "$85",
    body: "Ribbon in cream, blush, or sage.",
  },
  {
    title: "DIY bucket",
    price: "$75",
    body: "100 plus stems, ready for you to arrange.",
  },
] as const;

const THINGS_TO_KNOW = [
  "Keep the flowers cool and out of the sun until the ceremony. A wide-mouth vase in a cool room is best.",
  "Pickup close to the day is best. Garden flowers are cut open, so they won't last like shop flowers.",
  "If you want to arrange some flowers yourselves, leave extra time and a few helping hands.",
  "I can't guarantee specific colours or flowers. That's the garden being the garden — and it's what makes the bouquets feel like the day.",
] as const;

export default function WeddingsPage() {
  const photos = getWeddingPhotos();
  const feature =
    photos.find((photo) => photo.src.includes("img_0210")) || photos[0];
  const galleryPhotos = photos.filter((photo) => photo.src !== feature?.src);
  const squareReady = isSquareConfigured();

  return (
    <>
      <PageHeader
        eyebrow="For your day"
        title="Weddings"
        description="Garden-grown flowers for smaller weddings — bridal bouquets, party flowers, and arrangements cut from what's blooming in my backyard."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
          <Reveal variant="up">
            <p className="text-sage text-sm uppercase tracking-[0.2em] mb-3">
              Front Porch Flowers
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">
              Flowers that feel just gathered
            </h2>
            <div className="space-y-4 text-warm-brown/80 leading-relaxed">
              <p>
                I grow flowers in my backyard and make wedding flowers that look like
                they came straight from the garden — loose, whimsical, and full of
                whatever is blooming that week.
              </p>
              <p>
                I especially love smaller weddings, where I can take care with the
                bouquets and keep the flowers local. If you&apos;re planning a day in
                the Woodstock area, I&apos;d be glad to hear about it.
              </p>
            </div>
            <div className="mt-8">
              <WeddingInquiryButton squareReady={squareReady} />
            </div>
          </Reveal>

          {feature ? (
            <Reveal variant="scale">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream-dark">
                <Image
                  src={feature.src}
                  alt={feature.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="py-16 md:py-20 bg-brand-wash">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal variant="up" className="mb-10">
            <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
              How it works
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal">
              Simple, seasonal, and local
            </h2>
          </Reveal>
          <Reveal stagger variant="up" className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {HOW_IT_WORKS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-sage/15 bg-cream px-6 py-6"
              >
                <h3 className="font-display text-2xl text-charcoal mb-2">{item.title}</h3>
                <p className="text-warm-brown/80 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-cream-dark/30">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal variant="up" className="mb-10">
            <p className="text-sage text-sm uppercase tracking-[0.2em] mb-3">Wedding options</p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
              Bouquets and DIY buckets
            </h2>
            <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
              Bridal and bridesmaid bouquets come with a cream, blush, or sage ribbon.
              DIY buckets are 100 plus stems, ready to arrange yourselves.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {WEDDING_OPTIONS.map((item) => (
              <Reveal key={item.title} variant="up">
                <article className="h-full rounded-2xl border border-sage/15 bg-cream px-6 py-6">
                  <p className="text-terracotta font-medium mb-2">{item.price}</p>
                  <h3 className="font-display text-2xl text-charcoal mb-2">{item.title}</h3>
                  <p className="text-warm-brown/80 leading-relaxed">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal variant="up" className="mb-10">
            <p className="text-sage text-sm uppercase tracking-[0.2em] mb-3">Palettes</p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
              Soft or bright
            </h2>
            <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
              The garden decides the exact flowers. You can still lean the day toward
              quiet pastels or a livelier mix of colour.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <Reveal variant="up">
              <article className="overflow-hidden rounded-2xl border border-sage/15 bg-cream">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/photos/boquets/color-soft-example.webp"
                    alt="Soft pastel bouquet from Front Porch Flowers"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="px-6 py-5">
                  <h3 className="font-display text-2xl text-charcoal mb-1">Soft</h3>
                  <p className="text-warm-brown/80">Gentle, quiet tones for a calm garden look.</p>
                </div>
              </article>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <article className="overflow-hidden rounded-2xl border border-sage/15 bg-cream">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/photos/boquets/color-bright-example.webp"
                    alt="Bright colourful bouquet from Front Porch Flowers"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="px-6 py-5">
                  <h3 className="font-display text-2xl text-charcoal mb-1">Bright</h3>
                  <p className="text-warm-brown/80">Bold colour and a lively mix from the beds.</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {galleryPhotos.length ? (
        <section className="py-16 md:py-24 bg-cream-dark/30">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal variant="up" className="mb-10">
              <p className="text-sage text-sm uppercase tracking-[0.2em] mb-3">
                From a recent wedding
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
                A few flowers from the day
              </h2>
              <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
                Bridal bouquets, party flowers, and arrangements made for a Front Porch
                wedding. Photos by Lynn Murphy / Reflections Photo.
              </p>
            </Reveal>
            <PhotoGallery photos={galleryPhotos} layout="masonry" />
          </div>
        </section>
      ) : null}

      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal variant="up">
            <p className="text-sage text-sm uppercase tracking-[0.2em] mb-3">
              Things to know
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">
              A few notes before the day
            </h2>
            <ol className="space-y-4 text-warm-brown/80 leading-relaxed list-decimal pl-5">
              {THINGS_TO_KNOW.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-wash-header border-t border-sage/15">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Reveal variant="up">
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">
              Planning flowers for next year?
            </h2>
            <p className="text-warm-brown/80 mb-8 leading-relaxed">
              Send a note with your date and what you have in mind. I&apos;ll follow up
              by email.
            </p>
            <WeddingInquiryButton squareReady={squareReady} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
