import { ArrowUp } from "lucide-react";
import { useRevealOnce } from "@/hooks/use-reveal-once";

export default function Footer() {
  const footer = useRevealOnce<HTMLElement>();
  return (
    <footer ref={footer} className="portfolio-copyright border-t py-3">
      <div className="portfolio-copyright__body container mx-auto grid items-center gap-x-4 px-4 text-sm text-muted-foreground sm:grid-cols-[1fr_auto_1fr]">
        <p className="sm:col-start-2">© {new Date().getFullYear()} Teddy Yiu. All rights reserved.</p>
        <a href="#top" className="portfolio-copyright__top inline-flex min-h-11 items-center gap-2 justify-self-start rounded-sm text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:col-start-3 sm:justify-self-end">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
