"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { siWhatsapp } from "simple-icons";
import {
  getConfirmedValue,
  siteChannels,
  siteConfig,
  siteIdentity,
} from "@/config/site";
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

export function WhatsAppWidget({
  localPreview = false,
}: {
  localPreview?: boolean;
}) {
  const widgetRef = useRef<HTMLElement | null>(null);
  const phone = getConfirmedValue(siteConfig.phone)?.replace(/\D/g, "");
  const hasValidPhone = Boolean(phone && /^\d{10,15}$/.test(phone));
  const isVerified = siteChannels.whatsappVerified;

  useEffect(() => {
    const enquiry =
      document.getElementById("hero-enquiry") ??
      document.getElementById("contact-enquiry");
    const widget = widgetRef.current;
    if (!enquiry || !widget) {
      return;
    }

    const setVisibility = (visible: boolean) => {
      widget.hidden = visible;
    };
    const bounds = enquiry.getBoundingClientRect();
    setVisibility(bounds.top < window.innerHeight && bounds.bottom > 0);

    const observer = new IntersectionObserver(([entry]) => {
      setVisibility(entry?.isIntersecting ?? false);
    });
    observer.observe(enquiry);

    return () => observer.disconnect();
  }, []);

  if (!localPreview && (!isVerified || !hasValidPhone)) {
    return null;
  }

  const href = hasValidPhone ? `https://wa.me/${phone}` : null;

  return (
    <aside
      aria-label="WhatsApp contact"
      className={styles.widget}
      data-whatsapp-widget=""
      ref={widgetRef}
    >
      <div aria-hidden="true" className={styles.robotRig} data-robot-motion="">
        <span className={styles.cable} />
        <Image
          alt=""
          className={styles.robot}
          draggable={false}
          height={1402}
          sizes="(max-width: 640px) 48px, (max-width: 1100px) 116px, 136px"
          src="/images/whatsapp-robot.png"
          width={1122}
        />
        <span className={styles.robotEyes} />
      </div>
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
          aria-label="WhatsApp contact unavailable until the channel is verified"
          className={styles.whatsappLink}
          role="img"
        >
          <WhatsAppIcon />
        </span>
      )}
    </aside>
  );
}
