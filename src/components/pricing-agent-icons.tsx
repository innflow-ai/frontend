"use client";

import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
} from "@rive-app/react-webgl2";
import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./pricing-agent-icons.module.css";

// Keep these self-hosted binaries in sync with the installed WebGL2 runtime.
RuntimeLoader.setWasmUrl("/brand/agents/rive-2.44.0.wasm");
RuntimeLoader.setWasmFallbackUrl("/brand/agents/rive-fallback-2.44.0.wasm");

const assets = "/brand/agents/pricing";

type Agent = {
  name: string;
  artboard: string;
  /** Face and rim tints, as 0xRRGGBB, chosen to sit on the agent's tile. */
  face: number;
  rim: number;
  /** Canvas placement inside the tile, in % of the tile, matching the Figma crop. */
  crop: { width: number; left: number; top: number };
  /** Position of the tile centre in the 560 × 120 cluster, its size and tilt. */
  x: number;
  y: number;
  size: number;
  tilt: number;
};

const agents: Agent[] = [
  {
    name: "leaf",
    artboard: "Leaf Agent",
    face: 0xe6f8ec,
    rim: 0x63c98c,
    crop: { width: 167.08, left: -48.97, top: -15.64 },
    x: 32,
    y: 76,
    size: 40,
    tilt: 10,
  },
  {
    name: "berry",
    artboard: "Berry Agent",
    face: 0xfde9f0,
    rim: 0xe47fa8,
    crop: { width: 182.24, left: -50.3, top: -12.9 },
    x: 108,
    y: 44,
    size: 48,
    tilt: -8,
  },
  {
    name: "cloud",
    artboard: "Cloud Agent",
    face: 0xe8f4fd,
    rim: 0x7cb8e8,
    crop: { width: 165.88, left: -43.78, top: -11.32 },
    x: 184,
    y: 68,
    size: 56,
    tilt: 6,
  },
  {
    name: "head",
    artboard: "Head Agent",
    face: 0xeceeff,
    rim: 0x8a97f0,
    crop: { width: 162.66, left: -37.39, top: -14.93 },
    x: 376,
    y: 68,
    size: 56,
    tilt: -6,
  },
  {
    name: "droplet",
    artboard: "Droplet Agent",
    face: 0xe3f8f6,
    rim: 0x5fcfc9,
    crop: { width: 173.08, left: -39.37, top: -11.06 },
    x: 452,
    y: 44,
    size: 48,
    tilt: 8,
  },
  {
    name: "acorn",
    artboard: "Acorn Agent",
    face: 0xfbf0e3,
    rim: 0xe0a66c,
    crop: { width: 205.93, left: -53.06, top: -17.4 },
    x: 528,
    y: 76,
    size: 40,
    tilt: -10,
  },
];

const percent = (value: number, of: number) => `${(value / of) * 100}%`;

/** The six Innflow agents, animated on their colored tiles around the Innflow icon. */
export function PricingAgentIcons() {
  const cluster = useRef<HTMLDivElement>(null);
  const inView = useInView(cluster, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => setVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const animate = inView && visible && reducedMotion === false;

  // The agents watch the pointer anywhere on the page, not only over their own
  // canvas: forward page pointer moves to every agent canvas. The Rive runtime
  // listens for mouse events on its canvas, so forward them as mousemove.
  useEffect(() => {
    const root = cluster.current;
    if (!root || !animate || !window.matchMedia("(hover: hover)").matches)
      return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const forward = () => {
      frame = 0;
      if (!last) return;
      for (const canvas of root.querySelectorAll("canvas")) {
        if (last.target === canvas) continue;
        canvas.dispatchEvent(
          new MouseEvent("mousemove", {
            clientX: last.clientX,
            clientY: last.clientY,
          }),
        );
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(forward);
    };
    const leave = () => {
      last = null;
      for (const canvas of root.querySelectorAll("canvas")) {
        canvas.dispatchEvent(new MouseEvent("mouseout"));
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [animate]);

  return (
    <div ref={cluster} className={styles.cluster} aria-hidden="true">
      {agents.slice(0, 3).map((agent) => (
        <AgentTile
          key={agent.name}
          agent={agent}
          animate={animate}
          load={inView && reducedMotion === false}
        />
      ))}
      <span
        className={styles.tile}
        style={
          {
            left: percent(280 - 36, 560),
            top: percent(60 - 36, 120),
            width: percent(72, 560),
          } as CSSProperties
        }
      >
        <Image
          className={styles.still}
          src={`${assets}/innflow-icon.webp`}
          alt=""
          width={72}
          height={72}
          priority
        />
      </span>
      {agents.slice(3).map((agent) => (
        <AgentTile
          key={agent.name}
          agent={agent}
          animate={animate}
          load={inView && reducedMotion === false}
        />
      ))}
    </div>
  );
}

function AgentTile({
  agent,
  animate,
  load,
}: {
  agent: Agent;
  animate: boolean;
  load: boolean;
}) {
  // Load the runtime and file only once the cluster has been on screen.
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    if (load) setRequested(true);
  }, [load]);

  return (
    <span
      className={`${styles.tile} ${styles.agent}`}
      data-agent={agent.name}
      style={
        {
          left: percent(agent.x - agent.size / 2, 560),
          top: percent(agent.y - agent.size / 2, 120),
          width: percent(agent.size, 560),
          rotate: `${agent.tilt}deg`,
        } as CSSProperties
      }
    >
      {requested ? <AgentRive agent={agent} animate={animate} /> : null}
      <Image
        className={styles.still}
        src={`${assets}/${agent.name}-still.webp`}
        alt=""
        width={agent.size}
        height={agent.size}
        priority
      />
    </span>
  );
}

function AgentRive({ agent, animate }: { agent: Agent; animate: boolean }) {
  const [ready, setReady] = useState(false);
  const { rive, RiveComponent } = useRive({
    src: `${assets}/${agent.name}-agent.riv`,
    artboard: agent.artboard,
    stateMachines: "Agent States",
    autoplay: false,
    autoBind: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
    onRiveReady: () => setReady(true),
  });

  useEffect(() => {
    const instance = rive?.viewModelInstance;
    if (!instance) return;
    const tint = (path: string, color: number) =>
      instance
        .color(path)
        ?.rgb((color >> 16) & 255, (color >> 8) & 255, color & 255);
    tint("faceColor", agent.face);
    tint("rimColor", agent.rim);
  }, [rive, agent.face, agent.rim]);

  useEffect(() => {
    if (!rive) return;
    if (animate) rive.play();
    else rive.pause();
  }, [rive, animate]);

  return (
    <span
      className={styles.agentArt}
      data-ready={ready}
      style={{
        backgroundImage: `url(${assets}/${agent.name}-tile.webp)`,
      }}
    >
      <span
        className={styles.canvas}
        style={{
          width: `${agent.crop.width}%`,
          left: `${agent.crop.left}%`,
          top: `${agent.crop.top}%`,
        }}
      >
        <RiveComponent className={styles.fill} />
      </span>
    </span>
  );
}
