import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

// Visible breadcrumb trail plus its BreadcrumbList JSON-LD, so the two always match.
// `items` is the trail below Home: [["About", "/about"], ...]. The last item is the current page.
export default function Breadcrumbs({ items }) {
  const all = [["Home", "/"], ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav className="bc" aria-label="Breadcrumb">
        <ol>
          {all.map(([name, href], i) => (
            <li key={href}>
              {i === all.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
