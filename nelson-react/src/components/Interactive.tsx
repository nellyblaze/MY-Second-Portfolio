import { useEffect, useRef, useState } from "react";
import { skills, github } from "../data/profile";
export function Skills() {
  return (
    <div className="skills">
      {skills.map(([symbol, name]) => (
        <div className="skill" key={name}>
          <b>{symbol}</b>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}
export function Marquee() {
  return (
    <div aria-hidden="true" className="marquee">
      <div className="track">
        {[...skills, ...skills].map(([, name], i) => (
          <span key={i}>{name.toUpperCase()}　✳</span>
        ))}
      </div>
    </div>
  );
}
export function Terminal() {
  const [command, setCommand] = useState(""),
    [output, setOutput] = useState(
      "nelson@portfolio:~$ Type help to get started.",
    );
  const commands: Record<string, string> = {
    help: "Commands: about, skills, github, clear",
    about: "Chukwuemeka Nelson — Frontend Developer",
    skills: skills.map((s) => s[1]).join(", "),
    github,
  };
  return (
    <details className="terminal">
      <summary>Explore the interactive developer console</summary>
      <pre aria-live="polite">{output}</pre>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cmd = command.trim().toLowerCase();
          setOutput(
            cmd === "clear"
              ? ""
              : `> ${cmd}\n${Object.hasOwn(commands, cmd) ? commands[cmd] : "Unknown command. Type help."}`,
          );
          setCommand("");
        }}
      >
        <input
          aria-label="Terminal command"
          autoComplete="off"
          placeholder="help"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
        />
        <button type="submit">Run</button>
      </form>
    </details>
  );
}
export function Particles({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current,
      ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let w = 0,
      h = 0,
      mx = -999,
      my = -999,
      frame = 0;
    const parent = c.parentElement!;
    function draw(t = 0) {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += 30)
        for (let y = 0; y < h; y += 30) {
          const wave = Math.sin(x * 0.018 + y * 0.012 - t * 0.0018),
            d = Math.hypot(x - mx, y - my);
          ctx.fillStyle = `rgba(196,248,42,${Math.min(0.8, 0.1 + 0.1 * (wave + 1) + Math.max(0, 0.5 - d / 260))})`;
          ctx.beginPath();
          ctx.arc(
            x,
            y + wave * 5,
            1.2 + Math.max(0, 1 - d / 160),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
    }
    function tick(t: number) {
      draw(t);
      if (!paused && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function resize() {
      if (!c) return;
      w = c.width = c.clientWidth;
      h = c.height = c.clientHeight;
      draw();
    }
    function move(e: PointerEvent) {
      const r = c!.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    }
    function leave() {
      mx = my = -999;
    }
    function visibility() {
      cancelAnimationFrame(frame);
      if (!paused && !document.hidden) frame = requestAnimationFrame(tick);
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(c);
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    visibility();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [paused]);
  return <canvas ref={ref} aria-hidden="true" />;
}
