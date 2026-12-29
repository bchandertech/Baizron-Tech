import type { InsightArticle } from "@/content/insights";
import styles from "./insight-artwork.module.css";

type InsightArtworkProps = {
  title: string;
  visual: InsightArticle["visual"];
  id: string;
};

export function InsightArtwork({ title, visual, id }: InsightArtworkProps) {
  return (
    <svg
      aria-label={`Original abstract editorial artwork for ${title}`}
      className={styles.artwork}
      data-visual={visual}
      role="img"
      viewBox="0 0 640 360"
    >
      <defs>
        <pattern
          height="28"
          id={`${id}-grid`}
          patternUnits="userSpaceOnUse"
          width="28"
        >
          <path
            d="M 28 0 L 0 0 0 28"
            fill="none"
            stroke="var(--art-grid)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect
        className={styles.canvas}
        height="360"
        rx="20"
        width="640"
        x="0"
        y="0"
      />
      <rect fill={`url(#${id}-grid)`} height="360" opacity=".6" width="640" />
      {visual === "agents" && (
        <>
          <path
            className={styles.primaryPath}
            d="M55 207 C125 207 129 91 214 117 S314 262 394 178 497 72 585 126"
          />
          <path
            className={styles.secondaryPath}
            d="M56 249 C137 249 151 157 226 166 S333 225 404 222 507 124 585 176"
          />
          <circle className={styles.nodeGold} cx="214" cy="117" r="7" />
          <circle className={styles.nodeLight} cx="394" cy="178" r="8" />
          <circle className={styles.nodeGold} cx="504" cy="112" r="5" />
          <circle className={styles.nodeLight} cx="585" cy="126" r="8" />
          <path
            className={styles.faintPath}
            d="M214 117v106m180-45v89m-180-89h180"
          />
          <rect
            className={styles.module}
            height="44"
            rx="8"
            width="88"
            x="168"
            y="222"
          />
          <rect
            className={styles.module}
            height="44"
            rx="8"
            width="92"
            x="348"
            y="267"
          />
        </>
      )}
      {visual === "automation" && (
        <>
          <path
            className={styles.faintPath}
            d="M128 180h384M220 93v174m200-174v174"
          />
          <rect
            className={styles.module}
            height="74"
            rx="13"
            width="120"
            x="61"
            y="143"
          />
          <rect
            className={styles.moduleAccent}
            height="74"
            rx="13"
            width="120"
            x="260"
            y="143"
          />
          <rect
            className={styles.module}
            height="74"
            rx="13"
            width="120"
            x="459"
            y="143"
          />
          <path className={styles.primaryPath} d="M181 180h79m120 0h79" />
          <circle className={styles.nodeGold} cx="220" cy="180" r="6" />
          <circle className={styles.nodeGold} cx="420" cy="180" r="6" />
          <path
            className={styles.secondaryPath}
            d="M94 164h54m-54 15h37m-37 15h46M293 164h54m-54 15h40m-40 15h48M492 164h54m-54 15h32m-32 15h44"
          />
          <path className={styles.primaryPath} d="M121 143v-42h398v42" />
          <circle className={styles.nodeLight} cx="320" cy="101" r="6" />
        </>
      )}
      {visual === "web" && (
        <>
          <rect
            className={styles.module}
            height="214"
            rx="17"
            width="330"
            x="155"
            y="73"
          />
          <path className={styles.primaryPath} d="M156 120h328" />
          <circle className={styles.nodeGold} cx="180" cy="97" r="5" />
          <circle className={styles.nodeLight} cx="199" cy="97" r="5" />
          <circle className={styles.nodeLight} cx="218" cy="97" r="5" />
          <rect
            className={styles.moduleAccent}
            height="87"
            rx="8"
            width="104"
            x="178"
            y="145"
          />
          <path
            className={styles.primaryPath}
            d="M198 169h64m-64 16h43m-43 16h52"
          />
          <path
            className={styles.faintPath}
            d="M307 152h145m-145 19h111m-111 19h130m-130 19h94"
          />
          <circle className={styles.nodeGold} cx="501" cy="178" r="25" />
          <path
            className={styles.secondaryPath}
            d="M501 153v50m-25-25h50m-42-17 34 34m0-34-34 34"
          />
        </>
      )}
      {visual === "seo" && (
        <>
          <path
            className={styles.faintPath}
            d="M119 102h401M119 148h401M119 194h401M119 240h401M119 286h401"
          />
          <path
            className={styles.primaryPath}
            d="M119 286 214 218l78 25 101-114 127 50"
          />
          <circle className={styles.nodeGold} cx="214" cy="218" r="7" />
          <circle className={styles.nodeLight} cx="292" cy="243" r="7" />
          <circle className={styles.nodeGold} cx="393" cy="129" r="8" />
          <circle className={styles.nodeLight} cx="520" cy="179" r="7" />
          <path
            className={styles.secondaryPath}
            d="M214 218v68m179-157v157m127-107v107"
          />
          <rect
            className={styles.module}
            height="31"
            rx="6"
            width="97"
            x="164"
            y="303"
          />
          <rect
            className={styles.module}
            height="31"
            rx="6"
            width="97"
            x="344"
            y="303"
          />
        </>
      )}
      {visual === "geo" && (
        <>
          <path
            className={styles.primaryPath}
            d="M320 181 182 102m138 79 138-79m-138 79 0 111m-138-189 18 189m258-189-18 189"
          />
          <path
            className={styles.secondaryPath}
            d="M182 102 458 102M182 102l120 190m156-190L302 292"
          />
          <circle className={styles.nodeGold} cx="320" cy="181" r="26" />
          <circle className={styles.nodeLight} cx="182" cy="102" r="12" />
          <circle className={styles.nodeLight} cx="458" cy="102" r="12" />
          <circle className={styles.nodeGold} cx="320" cy="292" r="12" />
          <circle className={styles.nodeLight} cx="200" cy="291" r="8" />
          <circle className={styles.nodeLight} cx="440" cy="291" r="8" />
          <circle className={styles.nodeGold} cx="320" cy="181" r="6" />
        </>
      )}
      {visual === "design" && (
        <>
          <rect
            className={styles.module}
            height="218"
            rx="17"
            width="158"
            x="87"
            y="71"
          />
          <rect
            className={styles.moduleAccent}
            height="218"
            rx="17"
            width="158"
            x="241"
            y="71"
          />
          <rect
            className={styles.module}
            height="218"
            rx="17"
            width="158"
            x="395"
            y="71"
          />
          <circle className={styles.nodeGold} cx="166" cy="148" r="34" />
          <path
            className={styles.primaryPath}
            d="M127 218h78m-78 17h56m-56 17h68"
          />
          <path
            className={styles.secondaryPath}
            d="M281 117h78m-78 17h57m-57 17h68"
          />
          <circle className={styles.nodeLight} cx="320" cy="214" r="37" />
          <path className={styles.faintPath} d="M290 214h60m-30-30v60" />
          <path
            className={styles.primaryPath}
            d="M433 139h81m-81 19h53m-53 19h72m-72 61h56"
          />
          <rect
            className={styles.nodeGold}
            height="20"
            rx="5"
            width="80"
            x="432"
            y="220"
          />
        </>
      )}
      <path
        className={styles.border}
        d="M20 1h600a19 19 0 0 1 19 19v320a19 19 0 0 1-19 19H20A19 19 0 0 1 1 340V20A19 19 0 0 1 20 1Z"
      />
    </svg>
  );
}
