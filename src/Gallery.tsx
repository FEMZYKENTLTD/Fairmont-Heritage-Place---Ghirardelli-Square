import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  Maximize2,
} from "lucide-react";
import { Image } from "./Media";
import { photos } from "./data";
export default function Gallery() {
  const [filter, setFilter] = useState("All photographs");
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const current = active === null ? null : photos[active];
  const isOpen = active !== null;
  useEffect(() => {
    if (!isOpen) return;
    const d = dialog.current;
    d?.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d?.close();
      document.body.style.overflow = original;
      trigger.current?.focus();
    };
  }, [isOpen]);
  const close = () => setActive(null);
  const move = (amount: number) =>
    setActive((i) =>
      i === null ? null : (i + amount + photos.length) % photos.length,
    );
  return (
    <>
      <section className="page-intro gallery-intro">
        <p className="eyebrow">A CLOSER LOOK</p>
        <h1>
          The art of
          <br />
          <em>being here.</em>
        </h1>
        <p>
          Brick, light, water. A collection of small details that make this
          place unmistakably San Francisco.
        </p>
        <span className="collection-label">
          THE PHOTO JOURNAL <span>01 — 06</span>
        </span>
      </section>
      <section className="section gallery-section">
        <div
          className="filter-row"
          role="group"
          aria-label="Filter photographs"
        >
          {["All photographs", "The place", "Residence living"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="small gallery-count" role="status">
          {
            photos.filter(
              (p) => filter === "All photographs" || p.category === filter,
            ).length
          }{" "}
          photographs · Select an image to explore
        </p>
        <div className="gallery">
          {photos
            .filter(
              (p) => filter === "All photographs" || p.category === filter,
            )
            .map((p) => (
              <figure key={p.id}>
                <button
                  className="gallery-open"
                  aria-label={`View photograph: ${p.label}`}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setActive(photos.indexOf(p));
                  }}
                >
                  <Image id={p.id} />
                  <span className="gallery-image-label">{p.category}</span>
                  <span className="gallery-expand">
                    <Maximize2 size={19} />
                  </span>
                </button>
                <figcaption>
                  {p.label}
                  <span>FAIRMONT PHOTOGRAPHY</span>
                </figcaption>
              </figure>
            ))}
        </div>
        <p className="small image-rights">
          Official property photographs, served locally for this independent
          proposal. Residence images are representative, not a guarantee of a
          specific layout or view. Publication rights require confirmation
          before commercial launch.
        </p>
      </section>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby="photo-title"
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }}
      >
        {current && (
          <div className="lightbox-layout">
            <div className="lightbox-top">
              <span>GHIRARDELLI SQUARE · THE PHOTO JOURNAL</span>
              <button aria-label="Close photograph" onClick={close} autoFocus>
                <X />
              </button>
            </div>
            <div className="lightbox-image">
              <Image key={current.id} id={current.id} />
            </div>
            <div className="lightbox-bottom">
              <div>
                <p className="eyebrow">
                  {current.category} ·{" "}
                  {String((active ?? 0) + 1).padStart(2, "0")} / 06
                </p>
                <h2 id="photo-title">{current.label}</h2>
              </div>
              <div className="lightbox-controls">
                <button
                  aria-label="Previous photograph"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft />
                </button>
                <button aria-label="Next photograph" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              </div>
            </div>
            <p className="sr-only" aria-live="polite">
              {current.label}, photograph {(active ?? 0) + 1} of {photos.length}
            </p>
            <p className="lightbox-hint">
              Use the arrow keys to explore. Escape to close.{" "}
              <ArrowUpRight size={12} />
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
