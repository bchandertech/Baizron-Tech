import Image from "next/image";
import { siteIdentity } from "@/config/site";
import styles from "./site-shell.module.css";
import { HomeLink } from "./home-link";

export function SiteBrand() {
  return (
    <HomeLink className={styles.brand}>
      <Image
        alt={siteIdentity.name}
        className={styles.brandLogo}
        height={136}
        src="/images/logo/baizron-technology-logo.svg"
        width={476}
      />
    </HomeLink>
  );
}
