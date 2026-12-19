import { useState } from "react";
import "./like-magazine.css";

const stages = [
  {
    title: "Publishing",
    status: "Legacy site",
    heading: "Why change the publishing workflow?",
    detail: "Publishing an article on the old site was cumbersome for editors. The immediate priority was to give the team a simpler way to prepare and publish stories.",
  },
  {
    title: "WordPress",
    status: "Live",
    heading: "How would editors publish the next story?",
    detail: "I helped rebuild the site in WordPress and worked on page layouts and navigation. Editors can organise stories by category and surface selected articles on the homepage.",
  },
  {
    title: "Domain switch",
    status: "Completed",
    heading: "What happens to existing links?",
    detail: "I coordinated the domain switch with the technical team and reviewed how the new site should handle old article URLs. A bookmark can still point to a legacy page even after the homepage moves.",
  },
  {
    title: "Checkout",
    status: "Tested in staging",
    heading: "Could the magazine sell digital products?",
    detail: "I tested WooCommerce with a digital product, a cart and a sandbox payment. Voucher fulfilment and redemption are separate questions for a future release.",
  },
  {
    title: "Membership",
    status: "Planned",
    heading: "What might a reader account make possible?",
    detail: "Membership is a future direction. One question for discovery is which services should require an account and which should stay open to every reader.",
  },
];

export default function LikeMagazine() {
  const [selected, setSelected] = useState(1);
  const stage = stages[selected];
  return (
    <section id="like-magazine" aria-labelledby="like-title" className="like-case project-section section-grid relative border-y py-20">
      <div className="container relative mx-auto px-4">
        <div className="like-intro">
          <div data-project-intro>
            <p className="section-kicker">Recruit HK · Professional project</p>
            <h2 id="like-title" tabIndex={-1}>Like Magazine</h2>
            <p className="text-xl font-medium">Digital publishing platform modernisation</p>
            <p className="mt-5 max-w-[46ch] leading-7 text-muted-foreground">
              Editors needed an easier way to publish articles. I helped move Like Magazine to WordPress, coordinated the domain switch and tested a possible checkout flow for digital products.
            </p>
          </div>
          <figure className="like-preview">
            <div className="like-browser">
              <figcaption>likemagazine.com.hk</figcaption>
              <img loading="lazy" width="1849" height="927" src="/projects/like/desktop.png" alt="Like Magazine homepage with featured stories and category navigation" />
            </div>
            <div className="like-phone">
              <img loading="lazy" width="471" height="1024" src="/projects/like/mobile.jpg" alt="Mobile homepage with article search and editors’ picks" />
            </div>
          </figure>
        </div>
        <div className="like-map" role="group" aria-label="Explore platform decisions">
          {stages.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={selected === index}
              aria-controls="like-decision" onClick={() => setSelected(index)}>
              <strong>{item.title}</strong>
              <span>{item.status}</span>
            </button>
          ))}
        </div>
        <div id="like-decision" aria-live="polite" aria-atomic="true">
          <h3>{stage.heading}</h3>
          <p className="leading-7 text-muted-foreground">{stage.detail}</p>
        </div>
      </div>
    </section>
  );
}
