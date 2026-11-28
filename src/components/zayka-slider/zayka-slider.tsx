"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cropStyle } from "./assets";
import { type Piece } from "./layouts";
import { PRODUCTS, SHADOWS } from "./products";
import { initSlider } from "./engine";
import "./zayka-slider.css";

const u = (v: number) => `calc(${+v.toFixed(3)} * var(--u))`;

function PieceEl({ p }: { p: Piece }) {
  const outer: CSSProperties = {
    left: u(p.x),
    top: u(p.y),
    width: u(p.w),
    height: u(p.h),
    transform: p.mirror ? "scaleX(-1)" : undefined,
  };
  const inner = { ...cropStyle(p.crop, p.w), "--r": `${p.rot}deg` } as CSSProperties;
  return (
    <div className="zk-piece" style={outer}>
      <div className="zk-piece__img" data-bob style={inner} />
    </div>
  );
}

export function ZaykaSlider() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => initSlider(ref.current!), []);

  return (
    <div ref={ref} className="zk is-intro">
      <h1 className="zk-sr">Zayka — Authentic Arabian Taste</h1>
      <main className="zk-stage" data-stage aria-roledescription="carousel" aria-label="Zayka masalas">
        {PRODUCTS.map((p, i) => (
          <section
            key={p.id}
            className={`zk-slide${i === 0 ? " is-current" : ""}`}
            data-slide
            aria-roledescription="slide"
            aria-label={`${p.name}, ${i + 1} of ${PRODUCTS.length}`}
          >
            <div className="zk-frame">
              <div className="zk-layer" data-layer="word">
                <h2 className="zk-word" data-word>
                  {p.word}
                </h2>
              </div>
              <div className="zk-layer" data-layer="shadow" aria-hidden>
                {SHADOWS.map(([cx, cy, w, h]) => (
                  <span
                    key={cx}
                    className="zk-shadow"
                    style={{ left: u(cx - w / 2), top: u(cy - h / 2), width: u(w), height: u(h) }}
                  />
                ))}
              </div>
              <div className="zk-layer" data-layer="bottle">
                <div
                  className="zk-pouch"
                  role="img"
                  aria-label={`Zayka ${p.name} pouch`}
                  style={{
                    left: u(p.pouch.x),
                    top: u(p.pouch.y),
                    width: u(p.pouch.w),
                    height: u(p.pouch.h),
                    ...cropStyle(p.pouch, p.pouch.w),
                  }}
                />
              </div>
              <div className="zk-layer" data-layer="fruit" aria-hidden>
                {p.pieces
                  .filter((x) => x.layer === "fruit")
                  .map((x, k) => (
                    <PieceEl key={k} p={x} />
                  ))}
              </div>
              <div className="zk-layer zk-layer--corner" data-layer="corner" aria-hidden>
                {p.pieces
                  .filter((x) => x.layer === "corner")
                  .map((x, k) => (
                    <PieceEl key={k} p={x} />
                  ))}
              </div>
            </div>
          </section>
        ))}
        <div className="zk-edge" data-edge aria-hidden />
      </main>

      <div className="zk-ui">
        <header className="zk-header">
          <a href="#" className="zk-logo" data-rise="logo" aria-label="Zayka — Authentic Arabian Taste">
            {/* eslint-disable-next-line @next/next/no-img-element -- spec: plain image, no optimiser */}
            <img src="/images/web/logo.webp" alt="" width={438} height={403} />
          </a>
          <nav className="zk-tabs" data-tabs data-rise="tabs" aria-label="Masalas">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className="zk-tab"
                data-tab
                aria-label={p.name}
                aria-current={i === 0 ? "true" : "false"}
              >
                {p.word}
              </button>
            ))}
            <span className="zk-underline" data-underline aria-hidden />
          </nav>
          <div className="zk-account" data-rise="account">
            <a href="#">Cart</a>
            <span className="zk-sep" aria-hidden>
              |
            </span>
            <a href="#">Register</a>
          </div>
        </header>

        <a href="#" className="zk-shop" data-rise="shop">
          SHOP NOW
        </a>
        <button type="button" className="zk-arrow zk-arrow--prev" data-prev data-rise="prev" aria-label="Previous masala">
          <svg viewBox="0 0 28 28" aria-hidden>
            <path d="M24 14H4 M12 6l-8 8 8 8" />
          </svg>
        </button>
        <button type="button" className="zk-arrow zk-arrow--next" data-next data-rise="next" aria-label="Next masala">
          <svg viewBox="0 0 28 28" aria-hidden>
            <path d="M4 14h20 M16 6l8 8-8 8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
