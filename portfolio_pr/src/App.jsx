import { useEffect, useState } from "react";
import photo from "./photo.jpg";
import anime from "./anime.jpg";
import "./App.css";

const repo = "https://github.com/CryssTech-bit/";

const works = [
  ["Sprout", "Sprout", "A daily drawing streak app built with React."],
  [
    "Chowdeck clone",
    "chowdeck-clone",
    "A JavaScript take on a food delivery app.",
  ],
  ["AirBnb", "AirBnb", "An Airbnb-inspired JavaScript project."],
  ["To-Do App", "To-Do-App", "Keeps a list of tasks still to be done."],
  ["Submit Form", "Submit-Form", "A practice sign-in page in HTML and CSS."],
];

function Intro({ onNext }) {
  const [real, setReal] = useState(false);

  return (
    <section>
      <button
        className={real ? "avatar real" : "avatar"}
        onClick={() => setReal(!real)}
        aria-label="Switch between anime portrait and photo"
        aria-pressed={real}
      >
        <img src={anime} alt="Anime portrait of CryssTech" />
        <img src={photo} alt="Photo of CryssTech" />
      </button>
      <h1>CryssTech</h1>
      <p>
        Hi, I build for the web with JavaScript, React, HTML and CSS. My latest
        project, Sprout, helps artists keep a daily drawing streak.
      </p>
      <button className="btn" onClick={onNext}>
        See my works
      </button>
      <p>
        <a href="https://github.com/CryssTech-bit">GitHub</a>
      </p>
    </section>
  );
}

function Terminal() {
  const text = `> loading projects...\n> ${works.length} found. open album to view.`;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCount((c) => Math.min(c + 1, text.length)),
      40,
    );
    return () => clearInterval(timer);
  }, [text]);

  return (
    <pre className="terminal" aria-label={text}>
      {text.slice(0, count)}
      <span className="cursor">_</span>
    </pre>
  );
}

function Works({ onBack }) {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <button className="btn" onClick={onBack}>
        Back to intro
      </button>
      <h2>My works</h2>
      {!open ? (
        <>
          <Terminal />
          <div className="stage">
            <button className="album" onClick={() => setOpen(true)}>
              <span />
              <span />
              <span>Open album</span>
            </button>
            <div className="projector">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </>
      ) : (
        <div id="grid">
          {works.map(([name, slug, text], i) => (
            <article key={slug} style={{ "--d": `${i * 0.15}s` }}>
              <div>
                <header>~/{slug}</header>
                <h3>{name}</h3>
                <p>{text}</p>
                <a href={repo + slug} target="_blank" rel="noopener noreferrer">
                  View code
                </a>
              </div>
              <i style={{ "--x": "38%", "--s": "0s" }} />
              <i style={{ "--x": "50%", "--s": "0.7s" }} />
              <i style={{ "--x": "62%", "--s": "1.4s" }} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState("intro");

  return (
    <main>
      {page === "intro" ? (
        <Intro onNext={() => setPage("works")} />
      ) : (
        <Works onBack={() => setPage("intro")} />
      )}
    </main>
  );
}
