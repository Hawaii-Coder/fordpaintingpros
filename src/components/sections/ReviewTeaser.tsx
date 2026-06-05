import Link from "next/link";
import { Stars } from "@/components/icons";
import { reviews } from "@/lib/site-data";

export function ReviewTeaser() {
  const review = reviews[0];

  return (
    <section className="reviews section-tight">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow">Reviews</span>
          <h2>What Oahu homeowners say.</h2>
        </div>
        <div className="rev-grid" style={{ maxWidth: 720, margin: "0 auto" }}>
          <div className="rc reveal">
            <Stars />
            <p>&quot;{review.quote}&quot;</p>
            <cite>{review.attr}</cite>
          </div>
        </div>
        <p className="preview-cta reveal">
          <Link href="/services#reviews">Read all reviews →</Link>
        </p>
      </div>
    </section>
  );
}
