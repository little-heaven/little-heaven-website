import Link from "next/link";
import { PlanButton } from "./BookForm";

// Shared card footer: an underlined "Details" link and a compact primary button, always on one line.
export default function CardActions({ href, plan, mode = "enquire", label = "ENQUIRE" }) {
  return (
    <div className="card-actions">
      <Link className="link-btn" href={href}>View details</Link>
      <PlanButton plan={plan} mode={mode} className="btn btn-primary">{label}</PlanButton>
    </div>
  );
}
