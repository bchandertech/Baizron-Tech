import Image from "next/image";
import Link from "next/link";
import { siteIdentity } from "@/config/site";
import styles from "./site-shell.module.css";

export function SiteBrand() {
  return (
    <Link className={styles.brand} href="/">
      <Image
        alt={siteIdentity.name}
        className={styles.brandLogo}
        height={136}
        src="/images/logo/baizron-technology-logo.svg"
        width={476}
      />
    </Link>
  );
}
