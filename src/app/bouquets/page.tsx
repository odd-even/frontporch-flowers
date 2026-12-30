import Link from "next/link";
import { BouquetGrid } from "@/components/BouquetCard";
import { PageHeader } from "@/components/AboutTeaser";
import { getBouquets, getSiteSettings } from "@/lib/queries";
import { getContactEmail } from "@/lib/email";
import { SEASONAL_BOUQUETS_CLOSED, WEDDING_BOOKING_YEAR } from "@/lib/season";
import { isSquareConfigured } from "@/lib/square";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bouquets & Cut Flowers",
  description:
    "Order locally grown cut flowers and wild whimsical bouquets in Woodstock, NB. Seasonal backyard blooms for local pickup from Front Porch Flowers.",
  path: "/bouquets",
});

export default async function BouquetsPage() {
  const [bouquets, settings] = await Promise.all([getBouquets(), getSiteSettings()]);
  const contactEmail = getContactEmail(settings.email);

  return (
    <>
      <PageHeader
        title="Bouquets"
        description="Each bouquet is a one-of-a-kind gathering of backyard blooms grown in Woodstock, NB — loose, whimsical, and woven with local grasses and whatever wild things are calling that day. Perfect for laid-back celebrations, kitchen tables, and gifting."
      />
      {SEASONAL_BOUQUETS_CLOSED ? (
        <section className="py-10 bg-cream-dark/30">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="font-display text-2xl text-charcoal mb-3">
              Closed for the season
            </h2>
            <p className="text-warm-brown/80">
              Everyday bouquets are back in spring. Wedding and event requests for{" "}
              {WEDDING_BOOKING_YEAR} are open now on the{" "}
              <Link href="/weddings" className="text-sage-dark underline underline-offset-2 hover:text-moss">
                weddings page
              </Link>
              .
            </p>
          </div>
        </section>
      ) : null}

      <BouquetGrid
        bouquets={bouquets}
        showAll
        contactEmail={contactEmail}
        squareReady={isSquareConfigured()}
      />
    </>
  );
}
