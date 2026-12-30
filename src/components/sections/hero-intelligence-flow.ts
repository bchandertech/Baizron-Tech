export type FlowQuality = "desktop" | "tablet" | "mobile";

type Point = { x: number; y: number };

type MobileFlowGradients = {
  width: number;
  height: number;
  atmosphere: CanvasGradient;
  terrain: CanvasGradient;
  streams: readonly CanvasGradient[];
  readability: CanvasGradient;
};

const mobileGradients = new WeakMap<
  CanvasRenderingContext2D,
  MobileFlowGradients
>();
const terrainHeights = new WeakMap<
  CanvasRenderingContext2D,
  {
    width: number;
    height: number;
    columns: number;
    rows: number;
    values: Float64Array;
  }
>();

function getMobileFlowGradients(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
): MobileFlowGradients {
  const cached = mobileGradients.get(context);
  if (cached?.width === width && cached.height === height) return cached;

  const atmosphere = context.createRadialGradient(
    width * 0.68,
    height * 0.42,
    0,
    width * 0.68,
    height * 0.42,
    Math.max(width * 0.34, height * 0.55),
  );
  atmosphere.addColorStop(0, "rgba(63, 94, 139, 0.18)");
  atmosphere.addColorStop(0.44, "rgba(29, 54, 91, 0.11)");
  atmosphere.addColorStop(1, "rgba(11, 23, 43, 0)");

  const terrain = context.createLinearGradient(0, height * 0.58, 0, height);
  terrain.addColorStop(0, "rgba(47, 78, 117, 0.02)");
  terrain.addColorStop(0.48, "rgba(45, 75, 112, 0.09)");
  terrain.addColorStop(1, "rgba(19, 40, 69, 0.22)");

  const streams = Array.from({ length: 5 }, (_, index) => {
    const lane = index - 2;
    const laneOffset = lane * height * 0.018;
    const gradient = context.createLinearGradient(
      width * 0.22,
      height * 0.62 + laneOffset,
      width * 1.06,
      height * 0.48 + laneOffset * 0.72,
    );
    gradient.addColorStop(0, "rgba(212, 175, 55, 0.015)");
    gradient.addColorStop(0.24, "rgba(212, 175, 55, 0.18)");
    gradient.addColorStop(0.58, "rgba(143, 176, 214, 0.13)");
    gradient.addColorStop(0.82, "rgba(245, 213, 129, 0.16)");
    gradient.addColorStop(1, "rgba(212, 175, 55, 0.018)");
    return gradient;
  });

  const readability = context.createLinearGradient(0, 0, width * 0.7, 0);
  readability.addColorStop(0, "rgba(11, 23, 43, 0.44)");
  readability.addColorStop(0.48, "rgba(11, 23, 43, 0.16)");
  readability.addColorStop(0.82, "rgba(11, 23, 43, 0.04)");
  readability.addColorStop(1, "rgba(11, 23, 43, 0)");

  const gradients = {
    width,
    height,
    atmosphere,
    terrain,
    streams,
    readability,
  };
  mobileGradients.set(context, gradients);
  return gradients;
}

function cubicPoint(
  start: Point,
  control1: Point,
  control2: Point,
  end: Point,
  progress: number,
): Point {
  const inverse = 1 - progress;
  const inverseSquared = inverse * inverse;
  const progressSquared = progress * progress;

  return {
    x:
      inverseSquared * inverse * start.x +
      3 * inverseSquared * progress * control1.x +
      3 * inverse * progressSquared * control2.x +
      progressSquared * progress * end.x,
    y:
      inverseSquared * inverse * start.y +
      3 * inverseSquared * progress * control1.y +
      3 * inverse * progressSquared * control2.y +
      progressSquared * progress * end.y,
  };
}

function drawAtmosphere(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  parallaxX: number,
  parallaxY: number,
  cachedGradient?: CanvasGradient,
) {
  const centerX = width * 0.68 + parallaxX * 0.28;
  const centerY = height * 0.42 + parallaxY * 0.22;
  const radius = Math.max(width * 0.34, height * 0.55);
  const atmosphere =
    cachedGradient ??
    context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);

  if (!cachedGradient) {
    atmosphere.addColorStop(0, "rgba(63, 94, 139, 0.18)");
    atmosphere.addColorStop(0.44, "rgba(29, 54, 91, 0.11)");
    atmosphere.addColorStop(1, "rgba(11, 23, 43, 0)");
  }
  context.fillStyle = atmosphere;
  context.fillRect(0, 0, width, height);

  const drift = Math.sin(time * 0.08) * width * 0.012;
  const cloud = context.createRadialGradient(
    width * 0.78 + drift + parallaxX * 0.16,
    height * 0.23,
    0,
    width * 0.78 + drift,
    height * 0.23,
    width * 0.24,
  );
  cloud.addColorStop(0, "rgba(100, 133, 177, 0.065)");
  cloud.addColorStop(0.65, "rgba(51, 82, 125, 0.025)");
  cloud.addColorStop(1, "rgba(11, 23, 43, 0)");
  context.fillStyle = cloud;
  context.fillRect(0, 0, width, height);
}

function drawCloudIntelligence(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  parallaxX: number,
  parallaxY: number,
  quality: FlowQuality,
) {
  if (quality === "mobile") {
    return;
  }

  const nodes: readonly Point[] =
    quality === "tablet"
      ? [
          { x: 0.63, y: 0.24 },
          { x: 0.76, y: 0.17 },
          { x: 0.84, y: 0.29 },
          { x: 0.69, y: 0.36 },
        ]
      : [
          { x: 0.57, y: 0.25 },
          { x: 0.68, y: 0.17 },
          { x: 0.79, y: 0.22 },
          { x: 0.88, y: 0.14 },
          { x: 0.91, y: 0.34 },
          { x: 0.73, y: 0.38 },
          { x: 0.61, y: 0.43 },
        ];

  context.save();
  context.translate(parallaxX * 0.12, parallaxY * 0.08);
  context.lineWidth = 0.65;

  for (let index = 0; index < nodes.length; index += 1) {
    const current = nodes[index];
    const next = nodes[(index + 2) % nodes.length];
    context.beginPath();
    context.moveTo(current.x * width, current.y * height);
    context.bezierCurveTo(
      (current.x + (next.x - current.x) * 0.28) * width,
      (current.y - 0.04) * height,
      (current.x + (next.x - current.x) * 0.72) * width,
      (next.y + 0.035) * height,
      next.x * width,
      next.y * height,
    );
    context.strokeStyle =
      index % 3 === 0
        ? "rgba(212, 175, 55, 0.11)"
        : "rgba(143, 171, 207, 0.11)";
    context.stroke();
  }

  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    const pulse = 0.65 + Math.sin(time * 0.34 + index * 1.7) * 0.35;
    context.beginPath();
    context.arc(
      node.x * width,
      node.y * height,
      quality === "desktop" ? 1.35 : 1.1,
      0,
      Math.PI * 2,
    );
    context.fillStyle =
      index % 3 === 0
        ? `rgba(212, 175, 55, ${0.28 * pulse})`
        : `rgba(173, 198, 230, ${0.22 * pulse})`;
    context.fill();
  }

  context.restore();
}

function terrainHeight(
  normalizedX: number,
  normalizedDepth: number,
  width: number,
  height: number,
  time: number,
) {
  const horizon = height * 0.55;
  const base = horizon + normalizedDepth * height * 0.38;
  const rise = normalizedX * height * 0.12;
  const longWave =
    Math.sin(normalizedX * 5.2 + normalizedDepth * 2.1 + time * 0.18) *
    height *
    0.012;
  const crossWave =
    Math.sin(normalizedDepth * 7.4 - normalizedX * 2.6 - time * 0.11) *
    height *
    (0.008 + normalizedDepth * 0.012);
  const ridge =
    Math.exp(-Math.pow(normalizedX - 0.67 - normalizedDepth * 0.08, 2) * 10) *
    height *
    0.035 *
    normalizedDepth;

  return base - rise - ridge + longWave + crossWave;
}

function drawTerrain(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  parallaxX: number,
  parallaxY: number,
  quality: FlowQuality,
  cachedGradient?: CanvasGradient,
) {
  const terrainLeft = width * 0.24;
  const terrainRight = width * 1.03;
  const columnCount =
    quality === "desktop" ? 30 : quality === "tablet" ? 22 : 10;
  const rowCount = quality === "desktop" ? 18 : quality === "tablet" ? 14 : 8;
  let heightCache = terrainHeights.get(context);
  if (
    !heightCache ||
    heightCache.width !== width ||
    heightCache.height !== height ||
    heightCache.columns !== columnCount ||
    heightCache.rows !== rowCount
  ) {
    heightCache = {
      width,
      height,
      columns: columnCount,
      rows: rowCount,
      values: new Float64Array((columnCount + 1) * (rowCount + 1)),
    };
    terrainHeights.set(context, heightCache);
  }

  for (let row = 0; row <= rowCount; row += 1) {
    const depth = row / rowCount;
    for (let column = 0; column <= columnCount; column += 1) {
      const normalizedX = column / columnCount;
      heightCache.values[row * (columnCount + 1) + column] = terrainHeight(
        normalizedX,
        depth,
        width,
        height,
        time,
      );
    }
  }
  const heightAt = (row: number, column: number) =>
    heightCache.values[row * (columnCount + 1) + column];

  context.save();
  context.translate(parallaxX * 0.32, parallaxY * 0.18);

  const terrainShade =
    cachedGradient ?? context.createLinearGradient(0, height * 0.58, 0, height);
  if (!cachedGradient) {
    terrainShade.addColorStop(0, "rgba(47, 78, 117, 0.02)");
    terrainShade.addColorStop(0.48, "rgba(45, 75, 112, 0.09)");
    terrainShade.addColorStop(1, "rgba(19, 40, 69, 0.22)");
  }
  context.fillStyle = terrainShade;
  context.beginPath();
  context.moveTo(terrainLeft, terrainHeight(0, 0.2, width, height, time));

  for (let column = 0; column <= columnCount; column += 1) {
    const normalizedX = column / columnCount;
    const x = terrainLeft + (terrainRight - terrainLeft) * normalizedX;
    const y = heightAt(rowCount, column);
    context.lineTo(x, y);
  }
  context.lineTo(width * 1.08, height);
  context.lineTo(terrainLeft, height);
  context.closePath();
  context.fill();

  for (let row = 0; row <= rowCount; row += 1) {
    const depth = row / rowCount;
    context.beginPath();
    for (let column = 0; column <= columnCount; column += 1) {
      const normalizedX = column / columnCount;
      const x =
        terrainLeft +
        (terrainRight - terrainLeft) * normalizedX +
        Math.sin(depth * 2.8 + time * 0.08) * normalizedX * 2;
      const y = heightAt(row, column);

      if (column === 0) {
        context.moveTo(x, y);
      } else {
        context.lineTo(x, y);
      }
    }
    context.strokeStyle =
      row % 4 === 0 ? "rgba(212, 175, 55, 0.13)" : "rgba(131, 163, 203, 0.09)";
    context.lineWidth = row % 4 === 0 ? 0.72 : 0.48;
    context.stroke();
  }

  for (let column = 0; column <= columnCount; column += 2) {
    const normalizedX = column / columnCount;
    context.beginPath();
    for (let row = 0; row <= rowCount; row += 1) {
      const x = terrainLeft + (terrainRight - terrainLeft) * normalizedX;
      const y = heightAt(row, column);
      if (row === 0) {
        context.moveTo(x, y);
      } else {
        context.lineTo(x, y);
      }
    }
    context.strokeStyle =
      column % 8 === 0
        ? "rgba(212, 175, 55, 0.12)"
        : "rgba(142, 174, 210, 0.075)";
    context.lineWidth = 0.55;
    context.stroke();
  }

  context.restore();
}

function drawDataStreams(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  parallaxX: number,
  parallaxY: number,
  quality: FlowQuality,
  cachedGradients?: readonly CanvasGradient[],
) {
  const compact = quality === "mobile";
  const streamCount = quality === "desktop" ? 9 : quality === "tablet" ? 7 : 5;
  const pulseCount = compact ? 1 : quality === "tablet" ? 2 : 3;

  context.save();

  for (let index = 0; index < streamCount; index += 1) {
    const lane = index - (streamCount - 1) / 2;
    const laneOffset = lane * height * (compact ? 0.018 : 0.022);
    const startY = height * (compact ? 0.62 : 0.56) + laneOffset;
    const start: Point = {
      x: width * (compact ? 0.22 : -0.04),
      y: startY,
    };
    const control1: Point = {
      x: width * (compact ? 0.38 : 0.22),
      y:
        height * 0.42 +
        laneOffset * 0.5 +
        Math.sin(time * 0.16 + index * 0.62) * height * 0.018 +
        parallaxY * 0.18,
    };
    const control2: Point = {
      x: width * (compact ? 0.68 : 0.69),
      y:
        height * 0.72 +
        laneOffset * 0.4 -
        Math.cos(time * 0.13 + index * 0.47) * height * 0.016 +
        parallaxY * 0.12,
    };
    const end: Point = {
      x: width * 1.06,
      y:
        height * (compact ? 0.48 : 0.57) + laneOffset * 0.72 + parallaxY * 0.04,
    };

    context.beginPath();
    context.moveTo(start.x + parallaxX * 0.08, start.y);
    context.bezierCurveTo(
      control1.x + parallaxX * 0.12,
      control1.y,
      control2.x + parallaxX * 0.18,
      control2.y,
      end.x,
      end.y,
    );

    const streamGradient =
      cachedGradients?.[index] ??
      context.createLinearGradient(start.x, start.y, end.x, end.y);
    if (!cachedGradients) {
      streamGradient.addColorStop(0, "rgba(212, 175, 55, 0.015)");
      streamGradient.addColorStop(0.24, "rgba(212, 175, 55, 0.18)");
      streamGradient.addColorStop(0.58, "rgba(143, 176, 214, 0.13)");
      streamGradient.addColorStop(0.82, "rgba(245, 213, 129, 0.16)");
      streamGradient.addColorStop(1, "rgba(212, 175, 55, 0.018)");
    }
    context.strokeStyle = streamGradient;
    context.lineWidth = index % 4 === 0 ? 1 : 0.65;
    context.stroke();

    for (let pulseIndex = 0; pulseIndex < pulseCount; pulseIndex += 1) {
      const speed = 0.035 + (index % 3) * 0.006;
      const progress =
        (time * speed + index * 0.137 + pulseIndex * (1 / pulseCount)) % 1;
      const fade =
        Math.min(progress * 10, 1) * Math.min((1 - progress) * 10, 1);
      const point = cubicPoint(start, control1, control2, end, progress);

      context.beginPath();
      context.arc(
        point.x + parallaxX * (0.08 + progress * 0.1),
        point.y,
        pulseIndex === 0 ? 1.8 : 1.15,
        0,
        Math.PI * 2,
      );
      context.fillStyle =
        index % 3 === 0
          ? `rgba(245, 213, 129, ${0.82 * fade})`
          : `rgba(176, 203, 238, ${0.58 * fade})`;
      context.shadowBlur = 8;
      context.shadowColor = "rgba(212, 175, 55, 0.38)";
      context.fill();
      context.shadowBlur = 0;
    }
  }

  context.restore();
}

function drawReadabilityLayer(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  cachedGradient?: CanvasGradient,
) {
  const readability =
    cachedGradient ?? context.createLinearGradient(0, 0, width * 0.7, 0);
  if (!cachedGradient) {
    readability.addColorStop(0, "rgba(11, 23, 43, 0.44)");
    readability.addColorStop(0.48, "rgba(11, 23, 43, 0.16)");
    readability.addColorStop(0.82, "rgba(11, 23, 43, 0.04)");
    readability.addColorStop(1, "rgba(11, 23, 43, 0)");
  }
  context.fillStyle = readability;
  context.fillRect(0, 0, width, height);
}

export function drawHeroIntelligenceFlow(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  parallaxX: number,
  parallaxY: number,
  quality: FlowQuality,
) {
  if (width <= 0 || height <= 0) {
    return;
  }

  const gradients =
    quality === "mobile" && parallaxX === 0 && parallaxY === 0
      ? getMobileFlowGradients(context, width, height)
      : undefined;

  context.clearRect(0, 0, width, height);
  drawAtmosphere(
    context,
    width,
    height,
    time,
    parallaxX,
    parallaxY,
    gradients?.atmosphere,
  );
  drawCloudIntelligence(
    context,
    width,
    height,
    time,
    parallaxX,
    parallaxY,
    quality,
  );
  drawDataStreams(
    context,
    width,
    height,
    time,
    parallaxX,
    parallaxY,
    quality,
    gradients?.streams,
  );
  drawTerrain(
    context,
    width,
    height,
    time,
    parallaxX,
    parallaxY,
    quality,
    gradients?.terrain,
  );
  drawReadabilityLayer(context, width, height, gradients?.readability);
}
