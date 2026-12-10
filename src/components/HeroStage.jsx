import { useEffect, useRef, useState } from "react";

// The stage holds the canvas and the poster that shows until the first frame is
// drawn. three is pulled in as its own chunk after the page is interactive, so the
// hero copy paints first.

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}

export default function HeroStage({ sectionRef, dark, mirror, poster }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const sceneRef = useRef(null);
  const rebuiltRef = useRef(false);
  const lookRef = useRef({ dark, mirror });

  lookRef.current.dark = dark;
  lookRef.current.mirror = mirror;

  useEffect(() => {
    if (!canUseWebGL()) return undefined;
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let scene = null;
    let frame = 0;
    let live = false;
    let killed = false;
    let observer = null;
    let resizeObserver = null;
    let last = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let goal = 0;
    let current = 0;
    const rebuilt = rebuiltRef;
    let frozen = false;
    let frames = 0;

    // A theme flip rebuilds the scene; it picks up the scroll it is already at
    // instead of replaying the arrival.
    const resumed = rebuilt.current;
    rebuilt.current = true;

    const driftCopy = () => {
      frames += 1;
      if (frames % 3 !== 0) return;
      const shell = host.closest(".hero__sticky");
      if (shell) shell.style.setProperty("--cam-x", (scene.getAzimuth() * -18).toFixed(1) + "px");
    };

    const readScroll = () => {
      const el = sectionRef && sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 40 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      goal = p;
    };

    const tick = (now) => {
      if (!live) return;
      const t = now / 1000;
      const dt = last ? Math.min(t - last, 0.05) : 0.016;
      last = t;
      // Read the scroll every frame. A missed scroll event used to leave the scene
      // stuck at whatever it last heard.
      if (!frozen) readScroll();
      current += (goal - current) * Math.min(1, dt * 7);
      scene.setProgress(current);
      scene.render(dt);
      driftCopy();
      frame = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (live || !scene) return;
      live = true;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      live = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const onResize = () => {
      if (!scene || !host) return;
      scene.setSize(host.clientWidth, host.clientHeight);
      if (!live) {
        scene.setProgress(reduce ? 0.9 : current);
        scene.render(0.016);
        driftCopy();
      }
    };

    const boot = async () => {
      const [mod, site] = await Promise.all([
        import("../three/lightScene.js"),
        import("../sites/elara.js"),
      ]);
      if (killed) return;
      // The palette is read once, when the scene is built, so a theme change rebuilds
      // the scene on the site's dark palette rather than tinting the light one.
      scene = mod.createLightScene(canvas, dark ? site.elaraSiteDark : site.elaraSite);
      sceneRef.current = scene;
      // Hook so a capture can sit at an exact progress value.
      const capture = new URLSearchParams(window.location.search).has("cap");
      window.__heroSetProgress = (v, introSecs, clockSecs) => {
        frozen = true;
        goal = v;
        current = v;
        if (introSecs != null && scene && scene.setForcedIntro) scene.setForcedIntro(introSecs);
        if (clockSecs != null && scene && scene.setForcedClock) scene.setForcedClock(clockSecs);
        // In capture mode the loop is off, so the frame is drawn here: one render per
        // screenshot, with no requestAnimationFrame wait in between.
        if (capture && scene) {
          scene.setProgress(v);
          scene.render(0.016);
          driftCopy();
        }
      };
      scene.setSize(host.clientWidth, host.clientHeight);
      if (reduce || resumed) scene.skipIntro();
      readScroll();
      current = reduce ? 0.9 : resumed ? goal : 0;
      goal = current;
      scene.setProgress(current);
      scene.render(0.016);
      driftCopy();
      setReady(true);
      setEnabled(true);

      if (reduce) return;
      if (capture) return;

      window.addEventListener("scroll", readScroll, { passive: true });
      window.addEventListener("resize", onResize);

      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(host);

      observer = new IntersectionObserver(
        (entries) => {
          const seen = entries.some((e) => e.isIntersecting);
          if (seen && !document.hidden) startLoop();
          else stopLoop();
        },
        { rootMargin: "300px" }
      );
      observer.observe(host);

      const onHidden = () => {
        if (document.hidden) stopLoop();
        else startLoop();
      };
      document.addEventListener("visibilitychange", onHidden);
      host.__onHidden = onHidden;
    };

    boot();

    return () => {
      killed = true;
      stopLoop();
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", onResize);
      if (host.__onHidden) document.removeEventListener("visibilitychange", host.__onHidden);
      sceneRef.current = null;
      if (scene) scene.dispose();
    };
    // Rebuilt when the theme flips; direction changes are pushed in below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.setTheme(dark);
    scene.setMirror(mirror);
  }, [dark, mirror, enabled]);

  return (
    <div className="stage" ref={hostRef} aria-hidden="true">
      {poster ? (
        <div className="stage__poster">
          <img src={poster} alt="" />
        </div>
      ) : null}
      <canvas className={"stage__canvas" + (ready ? " is-ready" : "")} ref={canvasRef} />
    </div>
  );
}
