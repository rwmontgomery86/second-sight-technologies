import Image from "next/image";
import type { Project } from "@/lib/content";

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={`project-preview project-preview--${project.preview}`}>
      <div className="project-preview__meta">
        <span>{project.number}</span>
        <span>{project.platform}</span>
      </div>

      {project.preview === "lensloop" ? <LensLoopPreview /> : null}
      {project.preview === "pto" ? <PtoPreview /> : null}
      {project.preview === "jewelry" ? <JewelryPreview /> : null}
      {project.preview === "notifeyes" ? <NotifEyesPreview /> : null}
    </div>
  );
}

function LensLoopPreview() {
  return (
    <div className="product-window lensloop-ui" aria-label="Synthetic LensLoop interface preview">
      <div className="product-window__bar">
        <span className="mini-mark" />
        <strong>LensLoop</strong>
        <span className="product-window__status">FOLLOW-UP VIEW</span>
      </div>
      <div className="lensloop-ui__body">
        <aside aria-hidden="true">
          <span className="nav-line nav-line--active" />
          <span className="nav-line" />
          <span className="nav-line" />
          <span className="nav-line nav-line--short" />
        </aside>
        <div className="lensloop-ui__content">
          <div className="preview-heading">
            <div>
              <small>TODAY / PRACTICE VIEW</small>
              <strong>Follow-ups</strong>
            </div>
            <span>4 need attention</span>
          </div>
          <div className="followup-list">
            {[
              ["Comfort check", "Today", "OPEN"],
              ["Vision follow-up", "Tomorrow", "DUE"],
              ["Lens progress", "Friday", "PLANNED"],
            ].map(([label, date, status], index) => (
              <div className="followup-row" key={label}>
                <span className={`status-dot status-dot--${index}`} />
                <strong>{label}</strong>
                <span>{date}</span>
                <small>{status}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PtoPreview() {
  return (
    <div className="product-window pto-ui" aria-label="Synthetic PTO Hub interface preview">
      <div className="product-window__bar product-window__bar--dark">
        <span className="pto-wordmark">PTO / HUB</span>
        <span className="product-window__status">TEAM OPERATIONS</span>
      </div>
      <div className="pto-ui__body">
        <div className="pto-summary">
          <small>CURRENT PAY PERIOD</small>
          <strong>Team schedule</strong>
          <span>Apr 06–19</span>
        </div>
        <div className="pto-calendar" aria-hidden="true">
          {["MON", "TUE", "WED", "THU", "FRI"].map((day) => (
            <div key={day}>
              <small>{day}</small>
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
        <div className="pto-footer">
          <span><i /> Coverage confirmed</span>
          <strong>Review time</strong>
        </div>
      </div>
    </div>
  );
}

function JewelryPreview() {
  return (
    <div className="jewelry-visual">
      <Image
        src="/images/projects/taylored-beaded.png"
        alt="Colorful handmade bead necklaces arranged on fabric"
        fill
        sizes="(min-width: 1100px) 48vw, 92vw"
        className="jewelry-visual__image"
      />
      <div className="jewelry-visual__label">
        <small>ONE OF ONE / HANDMADE</small>
        <strong>Taylored<br />&amp; Beaded</strong>
        <span>Browse the collection →</span>
      </div>
    </div>
  );
}

function NotifEyesPreview() {
  return (
    <div className="notifeyes-ui" aria-label="Synthetic NotifEyes watch-zone interface preview">
      <div className="notifeyes-map" aria-hidden="true">
        <span className="map-line map-line--one" />
        <span className="map-line map-line--two" />
        <span className="watch-zone" />
        <span className="map-pin map-pin--one" />
        <span className="map-pin map-pin--two" />
        <span className="map-pin map-pin--three" />
      </div>
      <div className="notifeyes-panel">
        <Image
          src="/images/projects/notifeyes-logo.png"
          alt="NotifEyes"
          width={220}
          height={220}
          className="notifeyes-logo"
        />
        <small>WATCH ZONE / 12 MILES</small>
        <strong>Matching shifts</strong>
        <div className="shift-row"><span>MON</span><b>9:00–5:00</b><i>4.2 mi</i></div>
        <div className="shift-row"><span>THU</span><b>8:30–4:30</b><i>7.8 mi</i></div>
      </div>
    </div>
  );
}
