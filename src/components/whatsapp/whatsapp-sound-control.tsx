"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./whatsapp-widget.module.css";

const descentSoundStart = 0.13;
const descentEnd = 0.14;
const ascentStart = 0.5;
const ascentEnd = 0.56;
const movementStartTolerance = 150;
const soundLevel = 0.3;

type AudioSetup = {
  context: AudioContext;
  master: GainNode;
  sources: Set<OscillatorNode>;
  envelopes: Set<GainNode>;
};

function stopRobotSweep(setup: AudioSetup) {
  for (const source of setup.sources) {
    if (setup.context.state !== "closed") {
      source.stop();
    }
    source.disconnect();
  }
  setup.sources.clear();

  for (const envelope of setup.envelopes) {
    envelope.disconnect();
  }
  setup.envelopes.clear();
}

function playRobotSweep(
  setup: AudioSetup,
  direction: "up" | "down",
  availableDuration: number,
) {
  stopRobotSweep(setup);

  const { context, master } = setup;
  const duration = Math.min(0.36, availableDuration);
  if (duration <= 0 || context.state !== "running") {
    return;
  }

  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  const startFrequency = direction === "up" ? 560 : 920;
  const endFrequency = direction === "up" ? 920 : 560;
  const attack = Math.min(0.035, duration * 0.2);

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(startFrequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(
    endFrequency,
    start + duration * 0.75,
  );
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(1, start + attack);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope);
  envelope.connect(master);
  oscillator.onended = () => {
    setup.sources.delete(oscillator);
    setup.envelopes.delete(envelope);
    oscillator.disconnect();
    envelope.disconnect();
  };
  setup.sources.add(oscillator);
  setup.envelopes.add(envelope);
  try {
    oscillator.start(start);
    oscillator.stop(start + duration);
  } catch (error) {
    setup.sources.delete(oscillator);
    setup.envelopes.delete(envelope);
    oscillator.disconnect();
    envelope.disconnect();
    throw error;
  }
}

function createAudioSetup(): AudioSetup {
  const AudioContextConstructor =
    window.AudioContext ??
    (
      window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }
    ).webkitAudioContext;

  if (!AudioContextConstructor) {
    throw new Error("Audio is not supported in this browser.");
  }

  const context = new AudioContextConstructor();
  const master = context.createGain();
  master.gain.value = 0;

  return {
    context,
    master,
    sources: new Set(),
    envelopes: new Set(),
  };
}

function isSoundEnvironmentAvailable() {
  const desktop = window.matchMedia?.("(min-width: 641px)");
  const motionAllowed = window.matchMedia?.(
    "(prefers-reduced-motion: no-preference)",
  );

  return (
    (!desktop || desktop.matches) && (!motionAllowed || motionAllowed.matches)
  );
}

function crossedPhase(previous: number, current: number, target: number) {
  return current >= previous
    ? previous < target && current >= target
    : target > previous || target <= current;
}

export function WhatsAppSoundControl() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const audioSetupRef = useRef<AudioSetup | null>(null);
  const animationRef = useRef<Animation | null>(null);
  const audioActiveRef = useRef(false);
  const audioConnectedRef = useRef(false);
  const audioReadyRef = useRef(false);
  const activationTokenRef = useRef(0);
  const [audioActive, setAudioActive] = useState(false);
  const [status, setStatus] = useState("");

  const muteSound = useCallback(() => {
    audioActiveRef.current = false;
    audioReadyRef.current = false;
    activationTokenRef.current += 1;
    setAudioActive(false);
    setStatus("");
    const setup = audioSetupRef.current;
    if (!setup) {
      return;
    }

    if (setup.context.state === "closed") {
      return;
    }

    const now = setup.context.currentTime;
    setup.master.gain.cancelScheduledValues(now);
    setup.master.gain.setValueAtTime(0, now);
    if (audioConnectedRef.current) {
      setup.master.disconnect();
      audioConnectedRef.current = false;
    }
    stopRobotSweep(setup);
  }, []);

  const handlePlaybackFailure = useCallback(
    (message: string) => {
      muteSound();
      setStatus(message);
    },
    [muteSound],
  );

  const toggleSound = () => {
    if (audioActiveRef.current) {
      muteSound();
      return;
    }

    if (!isSoundEnvironmentAvailable()) {
      setStatus("Sound is unavailable while the robot animation is inactive.");
      return;
    }

    audioReadyRef.current = false;
    try {
      const setup = audioSetupRef.current ?? createAudioSetup();
      audioSetupRef.current = setup;
      const token = ++activationTokenRef.current;
      const now = setup.context.currentTime;
      setup.master.gain.cancelScheduledValues(now);
      setup.master.gain.setValueAtTime(0, now);
      if (!audioConnectedRef.current) {
        setup.master.connect(setup.context.destination);
        audioConnectedRef.current = true;
      }

      audioActiveRef.current = true;
      setAudioActive(true);
      setStatus("Robot movement sounds are enabled.");
      void setup.context
        .resume()
        .then(() => {
          if (!audioActiveRef.current || token !== activationTokenRef.current) {
            return;
          }

          if (setup.context.state !== "running") {
            handlePlaybackFailure("Audio could not start in this browser.");
            return;
          }

          setup.master.gain.setValueAtTime(
            soundLevel,
            setup.context.currentTime,
          );
          audioReadyRef.current = true;
        })
        .catch(() => {
          if (token === activationTokenRef.current) {
            handlePlaybackFailure(
              "Sound could not be enabled. Check browser audio settings.",
            );
          }
        });
    } catch (error) {
      handlePlaybackFailure(
        error instanceof Error
          ? error.message
          : "Sound could not be initialized.",
      );
    }
  };

  useEffect(
    () => () => {
      const setup = audioSetupRef.current;
      if (!setup) {
        return;
      }

      audioActiveRef.current = false;
      audioConnectedRef.current = false;
      audioReadyRef.current = false;
      activationTokenRef.current += 1;
      stopRobotSweep(setup);
      setup.master.disconnect();
      if (setup.context.state !== "closed") {
        const now = setup.context.currentTime;
        setup.master.gain.cancelScheduledValues(now);
        setup.master.gain.setValueAtTime(0, now);
        void setup.context.close();
      }
      audioSetupRef.current = null;
    },
    [],
  );

  useEffect(() => {
    const widget = buttonRef.current?.closest("[data-whatsapp-widget]");
    const robot = widget?.querySelector<HTMLElement>("[data-robot-motion]");

    if (!robot) {
      return;
    }

    const updateAnimation = () => {
      animationRef.current = robot.getAnimations?.()[0] ?? null;
    };

    updateAnimation();
    robot.addEventListener("animationstart", updateAnimation);
    robot.addEventListener("animationcancel", updateAnimation);

    return () => {
      robot.removeEventListener("animationstart", updateAnimation);
      robot.removeEventListener("animationcancel", updateAnimation);
      animationRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!audioActive) {
      return;
    }

    let frameId: number | null = null;
    let previousAnimation: Animation | null = null;
    let previousPhase: number | null = null;
    let lastDescentIteration = -1;
    let lastAscentIteration = -1;

    const sampleAnimation = () => {
      if (!audioActiveRef.current) {
        return;
      }

      const animation = animationRef.current;
      const animationTime = animation?.currentTime;

      if (animation !== previousAnimation) {
        const setup = audioSetupRef.current;
        if (setup) {
          stopRobotSweep(setup);
        }
        previousAnimation = animation;
        previousPhase = null;
        lastDescentIteration = -1;
        lastAscentIteration = -1;
      }

      if (typeof animationTime === "number") {
        const duration = animation?.effect?.getComputedTiming().duration;
        if (typeof duration !== "number" || duration <= 0) {
          const setup = audioSetupRef.current;
          if (setup) {
            stopRobotSweep(setup);
          }
          previousPhase = null;
          return;
        }

        const phase = ((animationTime % duration) + duration) % duration;
        const iteration = Math.floor(animationTime / duration);
        const descentSoundStartTime = duration * descentSoundStart;
        const descentEndTime = duration * descentEnd;
        const ascentStartTime = duration * ascentStart;
        const ascentEndTime = duration * ascentEnd;

        const descending =
          phase >= descentSoundStartTime && phase < descentEndTime;
        const ascending = phase >= ascentStartTime && phase < ascentEndTime;
        const setup = audioSetupRef.current;

        if (
          !descending &&
          previousPhase !== null &&
          previousPhase >= descentSoundStartTime &&
          previousPhase < descentEndTime
        ) {
          if (setup) {
            stopRobotSweep(setup);
          }
        }
        if (
          !ascending &&
          previousPhase !== null &&
          previousPhase >= ascentStartTime &&
          previousPhase < ascentEndTime
        ) {
          if (setup) {
            stopRobotSweep(setup);
          }
        }

        if (previousPhase !== null) {
          const crossedDescentStart =
            lastDescentIteration !== iteration &&
            crossedPhase(previousPhase, phase, descentSoundStartTime);
          if (crossedDescentStart) {
            lastDescentIteration = iteration;
            if (
              setup &&
              audioReadyRef.current &&
              setup.context.state === "running" &&
              audioConnectedRef.current &&
              descending &&
              phase < descentSoundStartTime + movementStartTolerance
            ) {
              try {
                playRobotSweep(setup, "down", (descentEndTime - phase) / 1000);
              } catch {
                handlePlaybackFailure(
                  "Robot descent sound could not be started.",
                );
              }
            }
          }
          const crossedAscentStart =
            lastAscentIteration !== iteration &&
            crossedPhase(previousPhase, phase, ascentStartTime);
          if (crossedAscentStart) {
            lastAscentIteration = iteration;
            if (
              setup &&
              audioReadyRef.current &&
              setup.context.state === "running" &&
              audioConnectedRef.current &&
              ascending &&
              phase < ascentStartTime + movementStartTolerance
            ) {
              try {
                playRobotSweep(setup, "up", (ascentEndTime - phase) / 1000);
              } catch {
                handlePlaybackFailure(
                  "Robot ascent sound could not be started.",
                );
              }
            }
          }
        }

        previousPhase = phase;
      } else {
        const setup = audioSetupRef.current;
        if (setup) {
          stopRobotSweep(setup);
        }
        previousPhase = null;
        lastDescentIteration = -1;
        lastAscentIteration = -1;
      }
    };

    const update = () => {
      frameId = null;
      sampleAnimation();
      if (audioActiveRef.current) {
        scheduleFrame();
      }
    };

    const scheduleFrame = () => {
      if (
        audioActiveRef.current &&
        document.visibilityState === "visible" &&
        frameId === null
      ) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    const resetPhase = () => {
      previousAnimation = null;
      previousPhase = null;
      if (document.visibilityState === "visible") {
        scheduleFrame();
      } else {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        const setup = audioSetupRef.current;
        if (setup) {
          stopRobotSweep(setup);
        }
      }
    };

    document.addEventListener("visibilitychange", resetPhase);
    resetPhase();

    return () => {
      document.removeEventListener("visibilitychange", resetPhase);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [audioActive, handlePlaybackFailure, muteSound]);

  useEffect(() => {
    const desktop = window.matchMedia?.("(min-width: 641px)");
    const motionAllowed = window.matchMedia?.(
      "(prefers-reduced-motion: no-preference)",
    );

    if (!desktop || !motionAllowed) {
      return;
    }

    const muteWhenUnavailable = () => {
      if (!desktop.matches || !motionAllowed.matches) {
        muteSound();
      }
    };

    desktop.addEventListener?.("change", muteWhenUnavailable);
    motionAllowed.addEventListener?.("change", muteWhenUnavailable);

    return () => {
      desktop.removeEventListener?.("change", muteWhenUnavailable);
      motionAllowed.removeEventListener?.("change", muteWhenUnavailable);
    };
  }, [muteSound]);

  return (
    <>
      <button
        aria-label={
          audioActive
            ? "Mute robot movement sounds"
            : "Enable robot movement sounds"
        }
        aria-pressed={audioActive}
        className={styles.soundToggle}
        data-enabled={audioActive}
        onClick={toggleSound}
        ref={buttonRef}
        type="button"
      >
        <svg
          aria-hidden="true"
          className={styles.soundIcon}
          focusable="false"
          viewBox="0 0 24 24"
        >
          <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
          {audioActive ? (
            <path
              d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          ) : (
            <path
              d="m16 9 5 6m0-6-5 6"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          )}
        </svg>
      </button>
      <span aria-live="polite" className="sr-only" role="status">
        {status}
      </span>
    </>
  );
}
