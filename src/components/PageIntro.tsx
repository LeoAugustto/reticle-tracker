import { MonitorPlay } from 'lucide-react';

export function PageIntro() {
  return (
    <section className="page-intro">
      <div>
        <h1>BO7 Reticle Tracker</h1>
        <p>Track every Black Ops 7 reticle challenge and save your progress locally.</p>
      </div>
      <button className="obs-button" type="button" disabled>
        <MonitorPlay size={17} />
        OBS Overlay
      </button>
    </section>
  );
}
