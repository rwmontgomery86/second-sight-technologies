"use client";

import Image from "next/image";
import { useState, useEffect, useSyncExternalStore } from "react";
import { projects, process } from "./projects";
import { Brand, Header, Icon, Modal } from "./ui";
import { Inquiry } from "./Inquiry";
import { emptyInquiry } from "./contact.js";
import { DeskMotion } from "./DeskMotion";

function Home() {
  const [preview, setPreview] = useState(null);
  return (
    <div id="top" className="landing">
      <Header />
      <section className="hero" aria-labelledby="hero-title">
        <div className="drawing">
          <Image
            unoptimized
            className="desk"
            src="/images/desk.webp"
            loading="eager"
            alt="A reading lamp, an open laptop, a steaming red mug and a black cat asleep on two books."
            width="680"
            height="274"
            fetchPriority="high"
          />
          <DeskMotion preview={Boolean(preview)} />
          {projects.map((p) => (
            <Image
              unoptimized
              className={"screen " + (preview === p.id ? "visible" : "")}
              key={p.id}
              src={"/images/" + p.image + ".webp"}
              width={p.width}
              height={p.height}
              alt=""
              aria-hidden="true"
            />
          ))}
        </div>
        <h1 id="hero-title">
          <span>Small business.</span>{" "}
          <span>
            Big ideas<span className="period">.</span>
          </span>
        </h1>
        <p>We design and build custom websites and apps.</p>
        <a className="pill primary" href="#contact">
          Tell us your idea <Icon />
        </a>
      </section>
      <nav className="rail" aria-label="Selected work">
        <a className="rail-label" href="#work">
          Selected work
        </a>
        {projects.map((p) => (
          <a
            key={p.id}
            href={"#work/" + p.id}
            onMouseEnter={() => setPreview(p.id)}
            onMouseLeave={() => setPreview(null)}
            onFocus={() => setPreview(p.id)}
            onBlur={() => setPreview(null)}
          >
            {p.title} <Icon />
          </a>
        ))}
      </nav>
    </div>
  );
}

function Work() {
  return (
    <section
      id="work"
      className="work area"
      aria-labelledby="work-title"
      tabIndex="-1"
    >
      <div className="section-heading">
        <h2 id="work-title">
          Our work<span>.</span>
        </h2>
        <a href="#contact" className="link">
          Start a project <Icon />
        </a>
      </div>
      <div className="portfolio">
        {projects.map((p) => (
          <a className="project" href={"#work/" + p.id} key={p.id}>
            <div className="project-art">
              <Image
                unoptimized
                src={"/images/" + p.image + ".webp"}
                width={p.width}
                height={p.height}
                alt=""
                className={"art " + p.image}
                loading="lazy"
              />
            </div>
            <div>
              <h3>
                {p.title} <Icon />
              </h3>
              <p>{p.short}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="area about"
      aria-labelledby="about-title"
      tabIndex="-1"
    >
      <div className="studio">
        <h2 id="about-title">
          The studio<span>.</span>
        </h2>
        <Image
          unoptimized
          src="/images/studio.webp"
          alt="A sketchbook with early designs for a website and mobile app."
          width="1152"
          height="768"
          loading="lazy"
        />
      </div>
      <div id="capabilities" className="story">
        <p>
          Second Sight Technologies is a small studio that builds tools for
          small businesses.
        </p>
        <p>
          Maybe your team shares a spreadsheet that’s getting hard to manage.
          Maybe your customers keep calling to ask what’s in stock. We start
          there, then design a website, web app or iOS app around the way you
          work.
        </p>
        <div id="process" className="questions">
          {process.map(([title, body]) => (
            <details name="process" key={title}>
              <summary>
                {title}
                <Icon name="more" />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
        <a className="pill" href="#contact">
          Tell us your idea <Icon />
        </a>
      </div>
    </section>
  );
}

function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="case">
      <div className="case-label">{project.type}</div>
      <h2 id="panel-title" tabIndex="-1">
        {project.title}
        <span>.</span>
      </h2>
      <Image
        unoptimized
        src={"/images/" + project.image + ".webp"}
        width={project.width}
        height={project.height}
        className={"art " + project.image}
        alt={project.alt}
      />
      <h3>{project.headline}</h3>
      <p>{project.problem}</p>
      <p>{project.response}</p>
      <div className="case-actions">
        <a className="pill" href="#contact">
          Start a project <Icon />
        </a>
        <a
          href={"#work/" + next.id}
          className="link"
          aria-label={"Next project, " + next.title}
        >
          Next project <Icon name="next" />
        </a>
      </div>
    </article>
  );
}

function Footer() {
  return (
    <footer className="area bottom">
      <Brand />
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact">
        Contact <Icon />
      </a>
      <a className="to-top" href="#top">
        Back to top <Icon name="top" />
      </a>
    </footer>
  );
}

const isDialog = (hash) =>
  hash === "#contact" || projects.some((p) => "#work/" + p.id === hash);
function subscribe(change) {
  window.addEventListener("popstate", change);
  window.addEventListener("hashchange", change);
  window.addEventListener("studio-panel", change);
  return () => {
    window.removeEventListener("popstate", change);
    window.removeEventListener("hashchange", change);
    window.removeEventListener("studio-panel", change);
  };
}
function changed() {
  window.dispatchEvent(new Event("studio-panel"));
}
function usePanels() {
  const hash = useSyncExternalStore(
    subscribe,
    () => location.hash,
    () => "",
  );
  useEffect(() => {
    function click(e) {
      const a = e.target.closest("a[href^='#']");
      if (
        !a ||
        !isDialog(a.hash) ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      e.preventDefault();
      if (isDialog(location.hash)) {
        history.replaceState(history.state, "", a.hash);
      } else {
        history.pushState({ panel: true }, "", a.hash);
      }
      changed();
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  function close() {
    if (history.state?.panel) {
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    changed();
  }
  return { hash, close };
}

export function App({ verificationKey = "" } = {}) {
  const { hash, close } = usePanels();
  const [data, setData] = useState(emptyInquiry);
  const current = projects.find((p) => "#work/" + p.id === hash);
  const contact = hash === "#contact";
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <main id="main-content">
        <Home />
        <Work />
        <About />
      </main>
      <Footer />
      {(contact || current) && (
        <Modal title={current?.title || "Contact"} close={close}>
          {contact ? (
            <Inquiry
              siteKey={verificationKey}
              data={data}
              setData={setData}
              close={close}
            />
          ) : (
            <CaseStudy project={current} />
          )}
        </Modal>
      )}
    </>
  );
}
