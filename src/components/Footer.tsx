import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <span className="logo" role="img" aria-label="아트지 로고" />
          <p className="slogan">{site.slogan}</p>
          <p>
            {site.name} · {site.artisticDirector} · 사업자등록번호 {site.bizNumber}
            <br />
            {site.certification}
            <br />
            {site.address} · <a href={`tel:${site.phone}`}>{site.phone}</a> ·{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="links">
            <Link href="/booking/resources/">자료실</Link>
            {site.social.blog ? (
              <a href={site.social.blog} target="_blank" rel="noopener noreferrer">Naver Blog</a>
            ) : null}
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </p>
          <p>© {year} ARTGEE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
