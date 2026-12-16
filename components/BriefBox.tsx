import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

export function BriefBox({ placement }: {placement: "article" | "calculator" | "worksheet"}) {
  return <aside className="ep-brief" aria-label="EVPulse newsletter">
    <div>
      <strong className="ep-kicker">EVPulse Weekly Brief</strong>
      <h2>One battery question a week</h2>
      <p>Get a worked example and a practical EV tool in your inbox. Free, with just your email.</p>
      {placement !== "worksheet" && <Link href="/resources/battery-loss">Try the free battery loss worksheet →</Link>}
    </div>
    <NewsletterForm placement={placement} />
  </aside>;
}
