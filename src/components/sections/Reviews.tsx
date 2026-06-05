import { Stars } from "@/components/icons";
import { reviews } from "@/lib/site-data";

type ReviewsProps = {
  items?: typeof reviews;
  showHeader?: boolean;
};

export function Reviews({
  items = reviews,
  showHeader = true,
}: ReviewsProps) {
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        {showHeader ? (
          <div className="sec-head center reveal">
            <span className="eyebrow">Reviews</span>
            <h2>What Oahu homeowners say.</h2>
            <p>Verbatim from our Yelp page.</p>
          </div>
        ) : null}
        <div className="rev-grid">
          {items.map((review) => (
            <div className="rc reveal" key={review.quote.slice(0, 40)}>
              <Stars />
              <p>&quot;{review.quote}&quot;</p>
              <cite>{review.attr}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
