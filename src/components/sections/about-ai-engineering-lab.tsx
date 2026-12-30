import { AboutAiEngineeringLabInteractions } from "./about-ai-engineering-lab-interactions";
import styles from "./about-ai-engineering-lab.module.css";

type AgentRole = "engineering" | "automation" | "design" | "growth";
type Point = readonly [number, number];

type ArmPose = {
  elbow: Point;
  wrist: Point;
};

const poses: Record<
  AgentRole,
  { left: ArmPose; right: ArmPose; lean: number; headTurn: number }
> = {
  engineering: {
    left: { elbow: [-47, 61], wrist: [-76, 75] },
    right: { elbow: [51, 61], wrist: [71, 77] },
    lean: -7,
    headTurn: -5,
  },
  automation: {
    left: { elbow: [-50, 62], wrist: [-75, 70] },
    right: { elbow: [52, 63], wrist: [79, 70] },
    lean: 5,
    headTurn: 7,
  },
  design: {
    left: { elbow: [-46, 68], wrist: [-64, 83] },
    right: { elbow: [47, 51], wrist: [68, 35] },
    lean: -9,
    headTurn: 10,
  },
  growth: {
    left: { elbow: [-52, 58], wrist: [-78, 48] },
    right: { elbow: [45, 70], wrist: [59, 91] },
    lean: 3,
    headTurn: -10,
  },
};

function Robot({ role }: { role: AgentRole }) {
  const pose = poses[role];

  function arm(side: "left" | "right") {
    const { elbow, wrist } = pose[side];
    const shoulder: Point = side === "left" ? [-30, 48] : [30, 48];

    return (
      <g
        className={`${styles.armGroup}${
          side === "right" ? ` ${styles.armRight}` : ""
        }`}
      >
        <path
          className={styles.armTube}
          d={`M${shoulder[0]} ${shoulder[1]}L${elbow[0]} ${elbow[1]}L${wrist[0]} ${wrist[1]}`}
        />
        <path
          className={styles.armInlay}
          d={`M${shoulder[0]} ${shoulder[1]}L${elbow[0]} ${elbow[1]}L${wrist[0]} ${wrist[1]}`}
        />
        <circle
          className={styles.shoulderJoint}
          cx={shoulder[0]}
          cy={shoulder[1]}
          r="12"
        />
        <circle
          className={styles.elbowJoint}
          cx={elbow[0]}
          cy={elbow[1]}
          r="8"
        />
        <circle
          className={styles.wristJoint}
          cx={wrist[0]}
          cy={wrist[1]}
          r="5"
        />
        <g
          className={styles.mechanicalHand}
          transform={`translate(${wrist[0]} ${wrist[1]}) scale(${wrist[0] < 0 ? -1 : 1} 1)`}
        >
          <path className={styles.palm} d="M0-5 9-4l5 5-5 5H0l-3-4V-1z" />
          <path className={styles.finger} d="m8-3 9-3m-7 7 11 0m-12 3 9 4" />
          <circle className={styles.fingerJoint} cx="9" cy="-4" r="1.5" />
        </g>
      </g>
    );
  }

  return (
    <g className={`${styles.robot} ${styles[role]}`}>
      <ellipse className={styles.robotShadow} cx="0" cy="181" rx="62" ry="10" />
      <g className={styles.legs}>
        <path
          className={styles.thigh}
          d="M-24 103q-10 5-9 18l8 22q10 5 20-2l-4-33z"
        />
        <path
          className={styles.thigh}
          d="M8 108l-4 33q10 7 20 2l8-22q1-13-9-18z"
        />
        <path className={styles.knee} d="M-25 137q9-6 19 1l-2 12q-9 6-18-1z" />
        <path className={styles.knee} d="M6 138q10-7 19-1l1 12q-9 7-18 1z" />
        <path className={styles.shin} d="M-25 148h16l-2 24h-17z" />
        <path className={styles.shin} d="M9 148h16l3 24H11z" />
        <path className={styles.boot} d="M-29 168h19l7 8-2 6h-34l3-8z" />
        <path className={styles.boot} d="M10 168h19l8 7 2 7H7l1-7z" />
        <path className={styles.legSeam} d="M-19 153h8m-9 8h8m15-8h8m-7 8h8" />
      </g>

      {arm("left")}
      {arm("right")}

      <g transform={`rotate(${pose.lean} 0 72)`}>
        <g className={styles.bodyMotion}>
          <path
            className={styles.torso}
            d="M-34 47q1-12 12-15l8-11h28l8 11q11 3 12 15l-5 54q-29 17-58 0z"
          />
          <path className={styles.collar} d="M-13 23h26l8 12-21 8-21-8z" />
          <path
            className={styles.chestArmor}
            d="M-26 44q26-12 52 0l-4 39q-22 12-44 0z"
          />
          <path className={styles.chestInset} d="M-13 48 0 44l13 4-2 26H-11z" />
          <path className={styles.chestCore} d="m0 51 7 6-2 10-5 4-5-4-2-10z" />
          <path
            className={styles.chestSeam}
            d="M-20 53v21m40-21v21M-18 89h36"
          />
          <path className={styles.vent} d="M-13 94h6m3 0h6m3 0h6" />
          <path
            className={styles.waist}
            d="M-26 101q26 13 52 0l6 15-32 12-32-12z"
          />
          <path className={styles.waistPanel} d="M-11 108h22v12h-22z" />
          <circle className={styles.statusLight} cx="21" cy="94" r="3" />
          <path
            className={styles.shoulderShell}
            d="M-42 43q-3-12 11-16l10 8-4 18z"
          />
          <path
            className={styles.shoulderShell}
            d="M42 43q3-12-11-16l-10 8 4 18z"
          />
        </g>
      </g>

      <g transform={`rotate(${pose.headTurn} 0 5)`}>
        <g className={styles.headMotion}>
          <path className={styles.neck} d="M-10 25v-12h20v12l-4 7H-6z" />
          <path
            className={styles.helmet}
            d="M-28-10l5-22q23-15 46 0l5 22-7 24Q0 29-21 14z"
          />
          <path
            className={styles.helmetSide}
            d="M-28-10l-7 7 4 15 10 3m49-25 7 7-4 15-10 3"
          />
          <path
            className={styles.visor}
            d="M-24-7q24-10 48 0l-2 15q-22 9-44 0z"
          />
          <path className={styles.visorLight} d="M-17 0q17-5 34 0" />
          <path className={styles.sensor} d="M-12 7h5m14 0h5" />
          <path className={styles.jaw} d="M-15 20q15 6 30 0" />
          <circle className={styles.templeDisk} cx="-29" cy="0" r="6" />
          <circle className={styles.templeDisk} cx="29" cy="0" r="6" />
          <path className={styles.blink} d="M-17-1h34" />
        </g>
      </g>
    </g>
  );
}

function Workstation({ role }: { role: AgentRole }) {
  const positions: Record<AgentRole, Point> = {
    engineering: [20, 77],
    growth: [680, 77],
    design: [20, 357],
    automation: [680, 357],
  };
  const [x, y] = positions[role];

  return (
    <g
      className={styles.workstation}
      transform={`translate(${x} ${y})`}
      aria-hidden="true"
    >
      <path
        className={styles.worktableShadow}
        d="m-12 132 182-24 47 21-182 27z"
      />
      <path className={styles.worktableTop} d="m-12 126 182-24 47 21-182 27z" />
      <path className={styles.worktableFace} d="m35 150 182-27v15L35 166z" />
      <path
        className={styles.worktableLeg}
        d="m49 160 8 2v36l-8-2zm139-20 8-1v35l-8 2z"
      />
      <path
        className={styles.worktableLight}
        d="m-7 127 166-22m-113 45v25m137-41v27"
      />
      <path
        className={styles.projectorBeam}
        d="m24 117 8-9 7 0-3 9m113-15 5-9 8-1 2 12"
      />
      <path className={styles.hologramScreen} d="M0 10 190 0l10 7v98L0 116z" />
      <path
        className={styles.screenEdge}
        d="m0 10 190-10v7L0 18zm0 98 200-10"
      />
      <path className={styles.screenGlint} d="m12 26 72-4m-72 5v67m175-81v16" />
      <circle className={styles.screenLed} cx="12" cy="18" r="2.5" />
      <text className={styles.screenTitle} x="22" y="22">
        {role === "engineering" && "SOFTWARE ENGINEERING"}
        {role === "automation" && "AI AUTOMATION"}
        {role === "design" && "CREATIVE DESIGN"}
        {role === "growth" && "SEO & DIGITAL MARKETING"}
      </text>
      <path className={styles.screenRule} d="m12 29 175-9" />

      {role === "engineering" && (
        <g className={styles.codePanel}>
          <path d="m15 43 54-3m-54 12 34-2m-34 11 61-3m-61 12 40-2m-40 11 51-3m-51 12 29-2" />
          <path className={styles.codeAccent} d="m89 38 82-4 2 48-82 4z" />
          <path
            className={styles.codePreview}
            d="m97 48 65-3m-65 9 29-1m-29 8 56-3m-56 9 40-2"
          />
          <path className={styles.codeCursor} d="m68 87 5 0" />
          <text className={styles.screenNote} x="16" y="108">
            UI / API / BUILD 04
          </text>
        </g>
      )}
      {role === "automation" && (
        <g className={styles.workflow}>
          <path className={styles.workflowPath} d="m30 63 43-3 42 0 43-4" />
          <path
            className={styles.workflowPathSecondary}
            d="m73 60 3 17 82-21"
          />
          <circle className={styles.workflowNode} cx="29" cy="63" r="8" />
          <circle className={styles.workflowNode} cx="73" cy="60" r="8" />
          <circle className={styles.workflowNode} cx="115" cy="60" r="8" />
          <circle className={styles.workflowNode} cx="158" cy="56" r="8" />
          <path
            className={styles.workflowGlyph}
            d="m25 63 8 0m-4-4v8m40-7h8m-4-4v8m37-4h8m-4-4v8m39-8h8m-4-4v8"
          />
          <text className={styles.screenNote} x="16" y="108">
            AGENT / API / APP
          </text>
          <text className={styles.screenMessage} x="119" y="108">
            FLOW LINKED
          </text>
        </g>
      )}
      {role === "design" && (
        <g className={styles.designPanel}>
          <path className={styles.designCanvas} d="m16 41 78-4 1 53-78 4z" />
          <path className={styles.designHero} d="m22 47 65-3v18l-65 3z" />
          <path className={styles.designRule} d="m23 72 34-2m-34 8 49-2" />
          <path className={styles.designTile} d="m105 39 30-2 1 42-30 2z" />
          <path className={styles.designTile} d="m143 37 34-2 1 42-34 2z" />
          <circle className={styles.designSwatch} cx="113" cy="91" r="3.5" />
          <circle className={styles.designSwatch} cx="126" cy="90" r="3.5" />
          <circle className={styles.designSwatch} cx="139" cy="89" r="3.5" />
          <text className={styles.screenMessage} x="118" y="108">
            BRAND PASS
          </text>
        </g>
      )}
      {role === "growth" && (
        <g className={styles.analytics}>
          <path
            className={styles.chartGrid}
            d="m16 47 169-9m-169 25 169-9m-169 25 169-9"
          />
          <path
            className={styles.chartLine}
            d="m19 78 24-11 19 4 24-18 18 9 22-16 27 7 25-17"
          />
          <circle className={styles.chartPoint} cx="178" cy="38" r="3" />
          <path
            className={styles.metricBars}
            d="m23 95 31-2m8-1 18-1m8-1 35-2"
          />
          <text className={styles.chartMetric} x="16" y="108">
            SEO / AEO / GEO
          </text>
          <text className={styles.screenMessage} x="124" y="108">
            SEARCH SIGNAL
          </text>
        </g>
      )}
    </g>
  );
}

function MessageBubble({
  x,
  y,
  message,
  sequence,
}: {
  x: number;
  y: number;
  message: string;
  sequence: number;
}) {
  return (
    <g
      className={`${styles.messageBubble}${
        sequence > 1 ? ` ${styles[`message${sequence}`]}` : ""
      }`}
      transform={`translate(${x} ${y})`}
      aria-hidden="true"
    >
      <path className={styles.messageTail} d="m11 19-3 8 12-8" />
      <rect className={styles.messageGlass} width="98" height="24" rx="12" />
      <circle className={styles.messageSignal} cx="12" cy="12" r="3" />
      <text className={styles.messageText} x="21" y="15">
        {message}
      </text>
    </g>
  );
}

export function AboutAIEngineeringLab() {
  return (
    <AboutAiEngineeringLabInteractions>
      <div className={styles.labHeader}>
        <div className={styles.labIdentity}>
          <span className={styles.labBrand}>BAIZRON TECHNOLOGY</span>
          <h3>AI Engineering Lab</h3>
        </div>
        <div className={styles.labActions}>
          <span className={styles.simulationStatus}>
            ILLUSTRATIVE SIMULATION
          </span>
        </div>
      </div>
      <svg
        className={styles.scene}
        viewBox="0 0 900 630"
        role="img"
        aria-labelledby="lab-title lab-description"
      >
        <title id="lab-title">Baizron Technology AI Engineering Lab</title>
        <desc id="lab-description">
          A connected, isometric illustration of four humanoid AI agents
          engineering software, automating workflows, creating digital
          experiences, and analyzing search performance around the Baizron
          neural core. This is a simulation, not live processing.
        </desc>
        <defs>
          <linearGradient id="lab-metal" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f8fbff" />
            <stop offset=".32" stopColor="#bdcad9" />
            <stop offset=".6" stopColor="#edf3fb" />
            <stop offset="1" stopColor="#7489a4" />
          </linearGradient>
          <linearGradient id="lab-metal-edge" x1="0" x2="1">
            <stop stopColor="#647b98" />
            <stop offset=".52" stopColor="#d9e4f0" />
            <stop offset="1" stopColor="#7187a2" />
          </linearGradient>
          <linearGradient id="lab-room" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#243b5a" />
            <stop offset=".54" stopColor="#172c49" />
            <stop offset="1" stopColor="#10213a" />
          </linearGradient>
          <radialGradient id="lab-core">
            <stop stopColor="#eff8ff" />
            <stop offset=".31" stopColor="#6d9ed3" />
            <stop offset=".72" stopColor="#244b82" />
            <stop offset="1" stopColor="#10213e" />
          </radialGradient>
          <radialGradient id="lab-ambient">
            <stop stopColor="#426b9d" stopOpacity=".42" />
            <stop offset="1" stopColor="#142742" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lab-hologram" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#e7f3ff" stopOpacity=".18" />
            <stop offset=".55" stopColor="#83b9ed" stopOpacity=".12" />
            <stop offset="1" stopColor="#e7f3ff" stopOpacity=".22" />
          </linearGradient>
          <filter id="lab-shadow" x="-35%" y="-25%" width="170%" height="170%">
            <feDropShadow
              dx="0"
              dy="9"
              stdDeviation="8"
              floodColor="#061326"
              floodOpacity=".38"
            />
          </filter>
          <filter id="lab-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          className={styles.roomShell}
          d="M20 314 450 90l430 224-430 226z"
        />
        <path
          className={styles.roomWall}
          d="M20 314 20 247 450 24l430 223v67L450 90z"
        />
        <path
          className={styles.roomBeam}
          d="m20 247 430 224 430-224M450 24v66m-311 94 622 324m-622 0 622-324"
        />
        <ellipse
          className={styles.ambientGlow}
          cx="451"
          cy="324"
          rx="400"
          ry="298"
        />
        <path className={styles.floor} d="M20 314 450 90l430 224-430 226z" />
        <path
          className={styles.floorGrid}
          d="M20 314h860M91 277l359 188 359-188M163 239l287 151 287-151M235 202l215 113 215-113M307 164l143 76 143-76M450 90v450M235 202l430 225m0-225L235 427"
        />
        <path
          className={styles.floorTrack}
          d="m72 314 378-197 378 197-378 197z"
        />
        <path
          className={styles.floorTrackInner}
          d="m125 314 325-170 325 170-325 170z"
        />
        <ellipse
          className={styles.coreReflection}
          cx="450"
          cy="405"
          rx="124"
          ry="34"
        />

        <g className={styles.network} aria-hidden="true">
          <path className={styles.networkLine} d="M408 302 286 260" />
          <path className={styles.networkLine} d="M492 302 614 260" />
          <path className={styles.networkLine} d="M408 350 286 417" />
          <path className={styles.networkLine} d="M492 350 614 417" />
          <path
            className={styles.networkLineSecondary}
            d="M286 260 182 176m432 84 102-84m-432 241-75 39m507-39 75 39"
          />
          <circle className={`${styles.dataPulse} ${styles.pulseOne}`} r="4" />
          <circle className={`${styles.dataPulse} ${styles.pulseTwo}`} r="4" />
          <circle
            className={`${styles.dataPulse} ${styles.pulseThree}`}
            r="4"
          />
          <circle className={`${styles.dataPulse} ${styles.pulseFour}`} r="4" />
        </g>

        <g className={styles.assembly} aria-hidden="true">
          <path
            className={styles.assemblyRay}
            d="m450 255v-28m-13 28 13-28 13 28"
          />
          <path
            className={styles.productFrame}
            d="m416 178 58-5 13 8v52l-71 6z"
          />
          <path
            className={styles.productHeader}
            d="m423 186 54-4m-49 10 52-4"
          />
          <path className={styles.productHero} d="m424 201 22-2 1 21-22 2z" />
          <path
            className={styles.productCard}
            d="m452 199 23-2 1 8-23 2zm1 13 23-2 1 8-23 2z"
          />
          <path
            className={styles.productPieces}
            d="m410 211-9-7m83-29 9-9m-65 77-7 9"
          />
        </g>

        <Workstation role="engineering" />
        <Workstation role="growth" />
        <Workstation role="design" />
        <Workstation role="automation" />

        <g className={styles.agentGroup}>
          <g transform="translate(246 206) scale(.9)">
            <Robot role="engineering" />
          </g>
        </g>
        <g className={`${styles.agentGroup} ${styles.farGrowth}`}>
          <g transform="translate(654 206) scale(-.9 .9)">
            <Robot role="growth" />
          </g>
        </g>
        <g className={`${styles.agentGroup} ${styles.nearDesigner}`}>
          <g transform="translate(266 408) scale(1.08)">
            <Robot role="design" />
          </g>
        </g>
        <g className={`${styles.agentGroup} ${styles.nearAutomation}`}>
          <g transform="translate(634 408) scale(-1.08 1.08)">
            <Robot role="automation" />
          </g>
        </g>

        <g className={styles.core}>
          <g transform="translate(450 322)">
            <ellipse
              className={styles.coreShadow}
              cx="0"
              cy="91"
              rx="80"
              ry="16"
            />
            <ellipse
              className={styles.coreOrbit}
              cx="0"
              cy="0"
              rx="111"
              ry="34"
            />
            <ellipse
              className={`${styles.coreOrbit} ${styles.coreOrbitTilt}`}
              cx="0"
              cy="0"
              rx="111"
              ry="34"
            />
            <circle className={styles.coreAura} r="75" />
            <circle className={styles.coreOuter} r="64" />
            <circle className={styles.coreSphere} r="56" />
            <path
              className={styles.neuralPath}
              d="m-34-16 19-14 18 12 24-15m-60 37 22-12 17 17 28-17m-39 33 17-10 22 11m-17-51-3 50m22-32 4 31m-54-21 41-1"
            />
            <circle className={styles.neuralNode} cx="-34" cy="-16" r="3" />
            <circle className={styles.neuralNode} cx="-15" cy="-30" r="3" />
            <circle className={styles.neuralNode} cx="3" cy="-18" r="3" />
            <circle className={styles.neuralNode} cx="27" cy="-33" r="3" />
            <circle className={styles.neuralNode} cx="-33" cy="5" r="3" />
            <circle className={styles.neuralNode} cx="-11" cy="-7" r="3" />
            <circle className={styles.neuralNode} cx="6" cy="10" r="3" />
            <circle className={styles.neuralNode} cx="34" cy="-7" r="3" />
            <circle className={styles.neuralNode} cx="-22" cy="27" r="3" />
            <circle className={styles.neuralNode} cx="-5" cy="17" r="3" />
            <circle className={styles.neuralNode} cx="17" cy="28" r="3" />
            <circle className={styles.corePulse} r="64" />
          </g>
        </g>

        <g className={styles.messages} aria-hidden="true">
          <MessageBubble x={315} y={207} message="BUILD READY" sequence={1} />
          <MessageBubble x={489} y={207} message="FLOW LINKED" sequence={2} />
          <MessageBubble x={316} y={431} message="BRAND PASS" sequence={3} />
          <MessageBubble x={489} y={431} message="SEARCH FOUND" sequence={4} />
        </g>

        <path className={styles.floorRim} d="M20 314 450 90l430 224-430 226z" />
      </svg>
    </AboutAiEngineeringLabInteractions>
  );
}
