import { useEffect } from "react";
import MascotWave from "@/components/mascot/MascotWave";
import MascotSwitcher from "@/components/mascot/MascotSwitcher";
import MascotOrbit from "@/components/mascot/MascotOrbit";

const OPTIONS = [
  {
    id: "a",
    name: "Option A: Hello",
    summary: "A friendly greeting. The mascot springs in, bobs on a breathing shadow, wiggles a wave every few seconds and tilts in 3D toward your cursor.",
    best: "Best for: the hero, or beside a headline.",
    Component: MascotWave,
  },
  {
    id: "b",
    name: "Option B: Topic switcher",
    summary: "Pick a topic and the mascot swaps to the matching pose with a spring pop, a ring and particle burst, and a typed caption. Autoplays until you take over.",
    best: "Best for: Services or Solutions, to show what NexusIQ helps with.",
    Component: MascotSwitcher,
  },
  {
    id: "c",
    name: "Option C: Global team",
    summary: "The world-holding mascot floats in the middle while the assistants orbit in 3D, swinging behind and in front. Hover to pause and name a pose.",
    best: "Best for: Local Support, Who We Work With or the closing section.",
    Component: MascotOrbit,
  },
];

export default function MascotAnimations() {
  useEffect(() => {
    document.title = "Mascot animations | NexusIQ";
  }, []);

  return (
    <div className="bg-nexus-bg pt-[96px]">
      <section className="page-container pb-6 pt-10 text-center">
        <div className="data-label mb-3">Display preview</div>
        <h1 className="font-heading text-page-title font-semibold tracking-[-0.02em] text-nexus-text text-balance">Three ways to animate the NexusIQ mascot</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-nexus-subtext">
          Same set of mascot poses, three different motion ideas. Try each one, then tell me which should go on the site and where.
        </p>
      </section>

      {OPTIONS.map(({ id, name, summary, best, Component }) => (
        <section key={id} id={id} className="page-container section-pad !pt-10">
          <div className="mb-5 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold text-nexus-text md:text-2xl">{name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nexus-subtext md:text-base">{summary}</p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-nexus-blue">{best}</p>
          </div>
          <Component />
        </section>
      ))}
    </div>
  );
}
