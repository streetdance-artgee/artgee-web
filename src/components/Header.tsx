import Link from "next/link";
import Nav from "./Nav";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label={`${site.shortName} 홈`}>
          <span className="logo" aria-hidden="true" />
          {site.brand}
        </Link>
        <Nav />
      </div>
    </header>
  );
}
