import { WorkshopBannerRotator, type BannerItem } from "@/components/WorkshopBannerRotator";
import { getPickYourOwnEvents } from "@/lib/queries";
import { formatShortDate, workshopAnchorId } from "@/lib/utils";

const WEDDING_BANNER_ITEM: BannerItem = {
  id: "weddings-now-booking",
  href: "/weddings",
  eyebrow: "Bridal packages",
  title: "Now booking weddings",
  detail: "· bridal bouquets, party flowers, and DIY buckets",
  cta: "See weddings",
};

export async function WorkshopBanner() {
  const events = await getPickYourOwnEvents();

  const items: BannerItem[] = [
    WEDDING_BANNER_ITEM,
    ...events.map((event) => {
      const dateLabel = formatShortDate(event.date);
      const timeLabel =
        event.startTime && event.endTime
          ? `${event.startTime.replace(":00 ", " ")}–${event.endTime.replace(":00 ", " ")}`
          : null;

      return {
        id: event._id,
        href: `/#${workshopAnchorId(event)}`,
        eyebrow: "Workshop",
        title: event.title,
        detail: `· ${dateLabel}${timeLabel ? ` · ${timeLabel}` : ""}`,
        cta: "Details",
      };
    }),
  ];

  return <WorkshopBannerRotator items={items} />;
}
