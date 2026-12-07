"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type HeroSlide = {
  id: string;
  title: string;
  kind: "MOVIE" | "SERIES";
  releaseLabel: string;
  releaseDate: string;
  image: string;
  countdown?: boolean;
};

const heroSlides: HeroSlide[] = [
  {
    id: "avengers-doomsday",
    title: "AVENGERS: DOOMSDAY",
    kind: "MOVIE",
    releaseLabel: "IN THEATERS",
    releaseDate: "DECEMBER 18, 2026",
    image: "/images/hero/avengers-doomsday.png",
    countdown: true,
  },
  {
    id: "avengers-secret-wars",
    title: "AVENGERS: SECRET WARS",
    kind: "MOVIE",
    releaseLabel: "IN THEATERS",
    releaseDate: "DECEMBER 17, 2027",
    image: "/images/hero/avengers-secret-wars.jpg",
  },
  {
    id: "visionquest",
    title: "VISIONQUEST",
    kind: "SERIES",
    releaseLabel: "RELEASED",
    releaseDate: "OCTOBER 14, 2026",
    image: "/images/hero/visionquest.jpg",
  },
  {
    id: "spider-man-brand-new-day",
    title: "SPIDER-MAN: BRAND NEW DAY",
    kind: "MOVIE",
    releaseLabel: "RELEASED",
    releaseDate: "JULY 31, 2026",
    image: "/images/hero/spider-man-brand-new-day.jpg",
  },
];

type CountdownTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  released: boolean;
};

function getCountdown(): CountdownTime {
  // Release date and time in India Standard Time.
  const releaseAt = new Date("2026-12-18T00:00:00+05:30").getTime();
  const difference = Math.max(0, releaseAt - Date.now());

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference % 86_400_000) / 3_600_000),
    minutes: Math.floor((difference % 3_600_000) / 60_000),
    seconds: Math.floor((difference % 60_000) / 1_000),
    released: difference === 0,
  };
}

function Countdown() {
  // Keep the first render identical on the server and in the browser.
  const [time, setTime] = useState<CountdownTime | null>(null);

  useEffect(() => {
    setTime(getCountdown());

    const interval = window.setInterval(() => {
      setTime(getCountdown());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  if (!time) {
    return <div className="hero-countdown" aria-hidden="true" />;
  }

  if (time.released) {
    return <div className="hero-countdown-released">NOW IN THEATERS</div>;
  }

  const units = [
    { value: time.days, label: "DAYS" },
    { value: time.hours, label: "HOURS" },
    { value: time.minutes, label: "MINUTES" },
    { value: time.seconds, label: "SECONDS" },
  ];

  return (
    <div
      className="hero-countdown"
      aria-label={`${time.days} days until Avengers Doomsday`}
    >
      {units.map((unit) => (
        <div className="hero-countdown-unit" key={unit.label}>
          <strong>{String(unit.value).padStart(2, "0")}</strong>
          <span>{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];

  useEffect(() => {
    const interval = window.setInterval(
      () => setActive((current) => (current + 1) % heroSlides.length),
      7000,
    );

    return () => window.clearInterval(interval);
  }, []);

  const previous = () =>
    setActive((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setActive((current) => (current + 1) % heroSlides.length);

  return (
    <section
      className="hero hero-carousel hero-release-carousel"
      aria-label="Featured Marvel releases"
    >
      <div
        className="hero-release-image"
        key={slide.id}
        style={{ backgroundImage: `url("${slide.image}")` }}
        role="img"
        aria-label={`${slide.title} promotional artwork`}
      />
      <div className="hero-release-shade" />

      {slide.countdown && (
        <div className="hero-countdown-center" key="doomsday-countdown">
          <Countdown />
        </div>
      )}

      <div className="hero-release-caption" key={`${slide.id}-caption`}>
        <span className="hero-release-kind">{slide.kind}</span>
        <h1>{slide.title}</h1>
        <p>
          {slide.releaseLabel} <span>·</span> {slide.releaseDate}
        </p>
      </div>

      <div className="hero-controls hero-release-controls">
        <div className="hero-pagination" aria-label="Choose featured release">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={active === index ? "true" : undefined}
              className={active === index ? "active" : ""}
              onClick={() => setActive(index)}
            />
          ))}
        </div>

        <div className="hero-arrows">
          <button type="button" aria-label="Previous slide" onClick={previous}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" aria-label="Next slide" onClick={next}>
            <ChevronRight size={18} />
          </button>
        </div>

        <span className="hero-index">
          0{active + 1} <i /> 0{heroSlides.length}
        </span>
      </div>
    </section>
  );
}
