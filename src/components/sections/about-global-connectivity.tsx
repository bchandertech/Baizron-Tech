"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe, LaptopMinimal, MessageCircle } from "lucide-react";
import styles from "./about-global-connectivity.module.css";

const mapWidth = 960;
const mapHeight = 500;
const home: Coordinate = [77.209, 28.6139];
const destinations = [
  { name: "North America", coordinate: [-74.006, 40.7128] as Coordinate },
  { name: "Europe", coordinate: [-0.1276, 51.5072] as Coordinate },
  { name: "Asia-Pacific", coordinate: [103.8198, 1.3521] as Coordinate },
  { name: "Australia", coordinate: [151.2093, -33.8688] as Coordinate },
  { name: "Africa", coordinate: [18.4241, -33.9249] as Coordinate },
  { name: "East Asia", coordinate: [139.6917, 35.6895] as Coordinate },
] as const;

type Coordinate = readonly [longitude: number, latitude: number];

function projectRaw([longitude, latitude]: Coordinate) {
  const radians = Math.PI / 180;
  const phi = latitude * radians;
  const lambda = longitude * radians;
  const theta = Math.asin((Math.sqrt(3) / 2) * Math.sin(phi));
  const theta2 = theta * theta;
  const theta4 = theta2 * theta2;
  const theta6 = theta4 * theta2;
  const theta8 = theta4 * theta4;
  const a1 = 1.340264;
  const a2 = -0.081106;
  const a3 = 0.000893;
  const a4 = 0.003796;

  return {
    x:
      (2 * Math.sqrt(3) * lambda * Math.cos(theta)) /
      (3 * (9 * a4 * theta8 + 7 * a3 * theta6 + 3 * a2 * theta2 + a1)),
    y: theta * (a4 * theta8 + a3 * theta6 + a2 * theta4 + a1),
  };
}

const worldX = projectRaw([180, 0]).x;
const worldY = projectRaw([0, 90]).y;
const mapScale = Math.min(
  (mapWidth - 40) / (worldX * 2),
  (mapHeight - 40) / (worldY * 2),
);

function project([longitude, latitude]: Coordinate) {
  const point = projectRaw([longitude, latitude]);
  return [
    mapWidth / 2 + point.x * mapScale,
    mapHeight / 2 - point.y * mapScale,
  ] as const;
}

function vector([longitude, latitude]: Coordinate) {
  const radians = Math.PI / 180;
  const lon = longitude * radians;
  const lat = latitude * radians;
  return [
    Math.cos(lat) * Math.cos(lon),
    Math.cos(lat) * Math.sin(lon),
    Math.sin(lat),
  ] as const;
}

function greatCircleSegments(destination: Coordinate) {
  const start = vector(home);
  const end = vector(destination);
  const angle = Math.acos(
    Math.max(
      -1,
      Math.min(
        1,
        start.reduce((sum, value, index) => sum + value * end[index], 0),
      ),
    ),
  );
  const samples: Coordinate[] = [];

  for (let index = 0; index <= 48; index += 1) {
    const fraction = index / 48;
    const sinAngle = Math.sin(angle);
    const point =
      angle < 1e-8
        ? start
        : start.map(
            (value, axis) =>
              (Math.sin((1 - fraction) * angle) * value +
                Math.sin(fraction * angle) * end[axis]) /
              sinAngle,
          );
    samples.push([
      Math.atan2(point[1], point[0]) * (180 / Math.PI),
      Math.atan2(point[2], Math.hypot(point[0], point[1])) * (180 / Math.PI),
    ]);
  }

  const segments: Coordinate[][] = [[samples[0]]];

  for (let index = 1; index < samples.length; index += 1) {
    const previous = samples[index - 1];
    const current = samples[index];
    let adjustedLongitude = current[0];

    if (adjustedLongitude - previous[0] > 180) adjustedLongitude -= 360;
    if (adjustedLongitude - previous[0] < -180) adjustedLongitude += 360;

    if (adjustedLongitude !== current[0]) {
      const seamLongitude = adjustedLongitude > previous[0] ? 180 : -180;
      const fraction =
        (seamLongitude - previous[0]) / (adjustedLongitude - previous[0]);
      const seamLatitude = previous[1] + fraction * (current[1] - previous[1]);
      segments[segments.length - 1].push([seamLongitude, seamLatitude]);
      segments.push([[-seamLongitude, seamLatitude], current]);
    } else {
      segments[segments.length - 1].push(current);
    }
  }

  return segments.map((segment) =>
    segment
      .map((coordinate, index) => {
        const [x, y] = project(coordinate);
        return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(" "),
  );
}

const mapArcs = destinations.map(({ name, coordinate }, index) => ({
  name,
  paths: greatCircleSegments(coordinate),
  point: project(coordinate),
  duration: `${7 + index * 0.7}s`,
  delay: index * 0.55,
}));
const [homeX, homeY] = project(home);

const highlights = [
  { icon: Globe, label: "Global Collaboration" },
  { icon: LaptopMinimal, label: "Remote-First Delivery" },
  { icon: MessageCircle, label: "Direct Communication" },
];

export function AboutGlobalConnectivity() {
  const mapRef = useRef<SVGSVGElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const isAnimationActive = isInView && isPageVisible;

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(map);

    const updateVisibility = () =>
      setIsPageVisible(document.visibilityState === "visible");

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <section
      aria-labelledby="global-connectivity-heading"
      className={styles.section}
    >
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.copy}>
            <div className={styles.eyebrow}>
              <span aria-hidden="true" />
              REMOTE DELIVERY. GLOBAL REACH.
            </div>
            <h2 id="global-connectivity-heading">
              Built to collaborate.
              <span> Available worldwide.</span>
            </h2>
            <p className={styles.description}>
              Baizron Technology works remotely with organizations across India
              and internationally. Project fit and scope are discussed
              individually.
            </p>

            <div className={styles.locations}>
              <div className={styles.location}>
                <Globe aria-hidden="true" size={19} />
                <div>
                  <strong>India</strong>
                  <span>Domestic collaboration</span>
                </div>
              </div>
              <div className={styles.location}>
                <Globe aria-hidden="true" size={19} />
                <div>
                  <strong>Worldwide</strong>
                  <span>Remote service availability</span>
                </div>
              </div>
            </div>

            <Link className={styles.button} href="/contact">
              Connect With Our Team
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>

          <div className={styles.mapColumn}>
            <div
              className={`${styles.mapShell} ${isAnimationActive ? styles.isActive : ""}`}
            >
              <svg
                ref={mapRef}
                aria-labelledby="connectivity-map-title connectivity-map-description"
                className={styles.map}
                role="img"
                viewBox={`0 0 ${mapWidth} ${mapHeight}`}
              >
                <title id="connectivity-map-title">
                  Illustrative global digital connectivity
                </title>
                <desc id="connectivity-map-description">
                  A projected world map with illustrative pathways to North
                  America, Europe, Asia-Pacific, Australia, Africa, and East
                  Asia. These pathways represent digital service availability,
                  not offices, clients, or completed projects.
                </desc>
                <image
                  aria-hidden="true"
                  height={mapHeight}
                  href="/images/section/global-connectivity-map.svg"
                  width={mapWidth}
                />
                <g className={styles.arcs} fill="none">
                  {mapArcs.map((arc) => (
                    <g key={arc.name}>
                      {arc.paths.map((path, segmentIndex) => (
                        <path d={path} key={`${arc.name}-${segmentIndex}`} />
                      ))}
                      <circle cx={arc.point[0]} cy={arc.point[1]} r="2.5" />
                    </g>
                  ))}
                </g>
                <g className={styles.signals} fill="none">
                  {mapArcs.flatMap((arc) =>
                    arc.paths.map((path, segmentIndex) => (
                      <path
                        className={styles.signal}
                        d={path}
                        key={`${arc.name}-signal-${segmentIndex}`}
                        style={{
                          animationDelay: `${arc.delay + segmentIndex * 0.35}s`,
                          animationDuration: arc.duration,
                        }}
                      />
                    )),
                  )}
                </g>
                <g className={styles.homeMarker}>
                  <circle
                    className={styles.pulse}
                    cx={homeX}
                    cy={homeY}
                    r="15"
                  />
                  <circle className={styles.ring} cx={homeX} cy={homeY} r="8" />
                  <circle
                    className={styles.center}
                    cx={homeX}
                    cy={homeY}
                    r="3.2"
                  />
                </g>
              </svg>
              <span className={styles.mapLabel}>Remote collaboration</span>
            </div>
            <p className={styles.mapNote}>
              Illustrative digital pathways. No international offices or client
              locations are implied.
            </p>
          </div>
        </div>

        <ul aria-label="How we work globally" className={styles.highlights}>
          {highlights.map(({ icon: Icon, label }) => (
            <li className={styles.highlight} key={label}>
              <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
