import Image from "next/image";
import { HeroBannerInteractions } from "./hero-banner-interactions";
import styles from "./hero-banner.module.css";

const artwork: readonly { src: string }[] = [
  { src: "/images/hero/sceen-1.webp" },
  { src: "/images/hero/sceen-2.webp" },
  { src: "/images/hero/sceen-3.webp" },
  { src: "/images/hero/screen-4.webp" },
];

export function HeroBanner() {
  return (
    <section
      aria-label="Main page introduction"
      className={styles.hero}
      data-home-hero
      data-home-section="hero"
    >
      <div aria-hidden="true" className={styles.ambientGlow} />

      <div
        aria-label="Animated vertical technology artwork"
        aria-hidden="true"
        className={styles.visualWall}
      >
        <div className={styles.wallScene}>
          {[
            styles.columnUpward,
            styles.columnUpwardSlow,
            styles.columnUpward,
          ].map((columnClass, columnIndex) => (
            <div
              className={`${styles.column} ${columnClass}`}
              key={columnIndex}
            >
              {[0, 1].map((sequenceIndex) => (
                <div className={styles.columnSequence} key={sequenceIndex}>
                  {artwork.map((image, imageIndex) => (
                    <div
                      className={`${styles.artworkCard} ${
                        styles[
                          `cardDepth${((columnIndex + imageIndex) % 3) + 1}`
                        ]
                      }`}
                      key={`${sequenceIndex}-${image.src}`}
                    >
                      <Image
                        alt=""
                        className={styles.artworkImage}
                        fill
                        preload={columnIndex === 0 && imageIndex === 0}
                        sizes="(max-width: 900px) 36vw, 42vw"
                        src={image.src}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <HeroBannerInteractions />
    </section>
  );
}
