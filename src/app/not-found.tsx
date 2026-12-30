import Link from "next/link";
import { PageHeader } from "@/components/AboutTeaser";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="Sorry, that page isn't here. It may have moved."
      />
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-3">
          <Link href="/" className="btn bg-terracotta text-cream hover:bg-terracotta-dark">
            Go to the homepage
          </Link>
          <Link href="/weddings" className="btn border border-sage/30 text-sage-dark hover:bg-sage/5">
            See weddings
          </Link>
        </div>
      </section>
    </>
  );
}
