import Image from "next/image";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Reveal } from "@/components/Reveal";
import { WeddingHero } from "@/components/WeddingHero";
import { WeddingInquiryButton } from "@/components/WeddingInquiryButton";
import { getWeddingBannerPhotos, getWeddingPhotos } from "@/lib/photos.server";
import { pageMetadata } from "@/lib/seo";
import { WEDDING_BOOKING_YEAR } from "@/lib/season";
import { isSquareConfigured } from "@/lib/square";

export const metadata = pageMetadata({
  title: "Wedding Flowers",
  description:
    `Wedding flowers from Front Porch Flowers in Woodstock, NB. Bridal bouquets, bridesmaid bouquets, and DIY buckets for ${WEDDING_BOOKING_YEAR}.`,
  path: "/weddings",
});

const HOW_IT_WORKS = [
  {
    title: "Seasonal flowers",
    body: `I do wedding flowers from late spring through early fall, while the garden is blooming. Everyday bouquets are closed for the winter. Wedding requests for ${WEDDING_BOOKING_YEAR} are open now.`,
  },
  {
    title: "Tell me about the day",
    body: "Send your date, how many bridal bouquets, bridesmaid bouquets, or DIY buckets you need, and which ribbon colour you'd like. I'll follow up by email.",
  },
  {
    title: "Local pickup",
    body: "The flowers are grown in my backyard in Bedell, just outside Woodstock. Pickup is local, so you get them soon after they're cut.",
  },
  {
    title: "Colours",
    body: "Tell me if you want softer colours or brighter ones. I'll use what's blooming that week.",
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
    body: "100 plus stems, if you'd like to arrange them yourselves.",
  },
] as const;

const THINGS_TO_KNOW = [
  "Keep the flowers cool and out of the sun until the ceremony. A vase in a cool room works well.",
  "Pick them up close to the day. Garden flowers don't last as long as shop flowers.",
  "If you're arranging some yourselves, leave extra time and have someone help.",
  "I can't promise specific colours or flowers. It depends on what's blooming that week.",
] as const;

export default function WeddingsPage() {
  const photos = getWeddingPhotos();
  const bannerPhotos = getWeddingBannerPhotos();
  const bannerSrcs = new Set(bannerPhotos.map((photo) => photo.src));
  const feature =
    photos.find((photo) => photo.src.includes("img_0210")) || photos[0];
  const galleryPhotos = photos.filter(
    (photo) => photo.src !== feature?.src && !bannerSrcs.has(photo.src)
  );
  const squareReady = isSquareConfigured();

  return (
    <>
      <WeddingHero photos={bannerPhotos} squareReady={squareReady} />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
          <Reveal variant="up">
            <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
              Front Porch Flowers
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-4">
              Wedding flowers from my backyard
            </h2>
            <div className="space-y-4 text-warm-brown/80 leading-relaxed">
              <p>
                I grow flowers in my backyard and make wedding bouquets from
                whatever is blooming that week.
              </p>
              <p>
                I like doing smaller weddings. If you&apos;re getting married around
                Woodstock in {WEDDING_BOOKING_YEAR}, send me a note and I&apos;ll get back to you.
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
                  quality={90}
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
              A few details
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

      <section id="wedding-options" className="scroll-mt-24 py-16 md:py-20 bg-cream-dark/30">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal variant="up" className="mb-10">
            <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">Bridal packages</p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
              Bouquets and DIY buckets
            </h2>
            <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
              Bridal and bridesmaid bouquets come with cream, blush, or sage ribbon.
              DIY buckets have 100 plus stems if you&apos;d like to arrange them yourselves.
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
            <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">Colours</p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
              Soft or bright
            </h2>
            <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
              You can ask for softer colours or a brighter mix.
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
                  <p className="text-warm-brown/80">Lighter, quieter colours.</p>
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
                  <p className="text-warm-brown/80">More colour, from whatever is blooming.</p>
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
              <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
                From a recent wedding
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
                Wedding photos
              </h2>
              <p className="text-warm-brown/80 max-w-2xl leading-relaxed">
                These are from a wedding I did. Photos by Lynn Murphy / Reflections Photo.
              </p>
            </Reveal>
            <PhotoGallery photos={galleryPhotos} layout="masonry" />
          </div>
        </section>
      ) : null}

      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal variant="up">
            <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
              Things to know
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-6">
              Before the wedding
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
              Getting married in {WEDDING_BOOKING_YEAR}?
            </h2>
            <p className="text-warm-brown/80 mb-8 leading-relaxed">
              Send me your date and what you need. I&apos;ll follow up by email.
            </p>
            <WeddingInquiryButton squareReady={squareReady} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
