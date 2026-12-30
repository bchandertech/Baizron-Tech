import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getConfirmedValue,
  siteChannels,
  siteConfig,
  siteIdentity,
} from "@/config/site";
import styles from "./site-shell.module.css";
import { HomeLink } from "./home-link";
import { SiteBrand } from "./site-brand";

const serviceCategories = getConfirmedValue(siteConfig.confirmedServices) ?? [];

export function Footer() {
  const publicEmail = siteChannels.publicContactVisibility.email
    ? siteConfig.email.value
    : null;
  const phone = siteChannels.publicContactVisibility.phone
    ? siteConfig.phone.value
    : null;
  const workingHours = siteConfig.workingHours.value.display;
  const replyTarget = siteConfig.firstReplyTarget.value.publicMessage;

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <SiteBrand />
          <p>{siteIdentity.positioning}</p>
          <span>{siteIdentity.tagline}</span>
        </div>
        <div>
          <h2>COMPANY</h2>
          <HomeLink>Home</HomeLink>
          <Link href="/about">About Us</Link>
          {siteConfig.demoList.value.length > 0 && (
            <Link href="/#work">Our Work</Link>
          )}
          <Link href="/#faq">FAQs</Link>
          <Link href="/blog">Insights</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
        <div>
          <h2>SERVICES</h2>
          {serviceCategories.map((category) => (
            <Link
              href={
                category.id === "ai-engineering"
                  ? "/services#ai-engineering"
                  : category.id === "web-software"
                    ? "/services#web-development"
                    : category.id === "search-optimization"
                      ? "/services#seo-marketing"
                      : category.id === "design-branding"
                        ? "/services#design-branding"
                        : "/services"
              }
              key={category.id}
            >
              {category.name}
            </Link>
          ))}
        </div>
        <div>
          <h2>INQUIRIES</h2>
          <p>Serving {siteIdentity.serviceCoverage}.</p>
          <p>{workingHours}</p>
          <p>{replyTarget}</p>
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
              Call {siteIdentity.name}: {phone}
            </a>
          )}
          {publicEmail && <a href={`mailto:${publicEmail}`}>{publicEmail}</a>}
          <Link className={styles.footerEnquiry} href="/contact">
            Start an Enquiry <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
      <div className={`${styles.container} ${styles.copyright}`}>
        <span>
          © {new Date().getFullYear()} {siteIdentity.name}. All rights reserved.
        </span>
        <span>Designed for practical, responsible technology.</span>
      </div>
    </footer>
  );
}
