import Image from "next/image";
import { siWhatsapp } from "simple-icons";
import {
  getConfirmedValue,
  isLocalPreview,
  siteConfig,
  siteIdentity,
} from "@/config/site";
import { WhatsAppSoundControl } from "./whatsapp-sound-control";
import styles from "./whatsapp-widget.module.css";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.whatsappIcon}
      focusable="false"
      height={32}
      viewBox="0 0 24 24"
      width={32}
    >
      <path d={siWhatsapp.path} fill="currentColor" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const phone = getConfirmedValue(siteConfig.phone)?.replace(/\D/g, "");
  const message = getConfirmedValue(siteConfig.whatsappMessage)?.trim();
  const localPreview = isLocalPreview();
  const hasValidPhone = Boolean(phone && /^\d{10,15}$/.test(phone));

  if (!localPreview && (!hasValidPhone || !message)) {
    return null;
  }

  const href = hasValidPhone
    ? `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : null;

  return (
    <aside
      aria-label="WhatsApp contact"
      className={styles.widget}
      data-whatsapp-widget=""
    >
      <div aria-hidden="true" className={styles.robotRig} data-robot-motion="">
        <span className={styles.cable} />
        <Image
          alt=""
          className={styles.robot}
          draggable={false}
          height={1402}
          src="/images/whatsapp-robot.png"
          width={1122}
        />
      </div>
      <WhatsAppSoundControl />
      {href ? (
        <a
          aria-label={`Chat with ${siteIdentity.name} on WhatsApp`}
          className={styles.whatsappLink}
          href={href}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WhatsAppIcon />
        </a>
      ) : (
        <span
          aria-label="WhatsApp chat unavailable until a business number is configured"
          className={styles.whatsappLink}
          role="img"
        >
          <WhatsAppIcon />
        </span>
      )}
    </aside>
  );
}
