import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUpRight,
  ChevronDown,
  Play,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import Phone from './components/Phone.jsx';
import {
  PHONES,
  PRESETS,
  TICKER_ITEMS,
  VIDEOS,
  formatRam,
  getPhone,
} from './data.js';

const METRICS = [
  {
    key: 'screen',
    label: 'Screen',
    hint: 'inches',
    min: 3,
    max: 6,
    higherBetter: true,
    value: (p) => p.display.inches,
    format: (p) => `${p.display.inches}″`,
  },
  {
    key: 'ppi',
    label: 'Sharpness',
    hint: 'ppi',
    min: 140,
    max: 480,
    higherBetter: true,
    value: (p) => p.display.ppi,
    format: (p) => `${p.display.ppi} ppi`,
  },
  {
    key: 'ram',
    label: 'Memory',
    hint: 'RAM',
    min: 0,
    max: 3072,
    higherBetter: true,
    value: (p) => p.ramMB,
    format: (p) => formatRam(p.ramMB),
  },
  {
    key: 'camera',
    label: 'Camera',
    hint: 'MP',
    min: 0,
    max: 14,
    higherBetter: true,
    value: (p) => p.cameraMP,
    format: (p) => `${p.cameraMP} MP`,
  },
  {
    key: 'weight',
    label: 'Weight',
    hint: 'lighter wins',
    min: 80,
    max: 180,
    higherBetter: false,
    value: (p) => p.weight,
    format: (p) => `${p.weight} g`,
  },
  {
    key: 'year',
    label: 'Released',
    hint: 'year',
    min: 2006,
    max: 2018,
    higherBetter: true,
    value: (p) => p.year,
    format: (p) => `${p.year}`,
  },
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Retina Rewind — back to top">
      <span className="brand__mark" aria-hidden="true" />
      <span className="brand__text">Retina Rewind</span>
    </a>
  );
}

function SectionHead({ index, kicker, title, copy, dark = false, titleId }) {
  return (
    <header className={`section-head ${dark ? 'section-head--dark' : ''}`.trim()}>
      <div>
        <p className="section-kicker">
          <span>{index}</span>
          {kicker}
        </p>
        <h2 className="section-title" id={titleId}>
          {title}
        </h2>
      </div>
      <p className="section-copy">{copy}</p>
    </header>
  );
}

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map((item, index) => (
          <span className="ticker__item" key={`${item}-${index}`}>
            {item}
            <span className="ticker__star">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" />
            A very serious* phone museum
          </p>
          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">Retina</span>
            <span className="hero__title-line hero__title-line--accent">
              Rewind
              <span className="hero__star" aria-hidden="true">
                ✳
              </span>
            </span>
          </h1>
          <p className="hero__lede">
            Ten old iPhones. One decade of huge leaps, tiny screens, and questionable
            courage. Pick a favorite, start a face-off, and remember when phones were
            fun.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#lineup">
              Enter the museum
              <ArrowDown size={17} />
            </a>
            <a className="btn btn--ghost" href="#faceoff">
              Start a face-off
              <ArrowLeftRight size={17} />
            </a>
          </div>
          <dl className="hero__stats">
            <div>
              <dt>The era</dt>
              <dd>2007 → 2017</dd>
            </div>
            <div>
              <dt>Specimens</dt>
              <dd>10 legends</dd>
            </div>
            <div>
              <dt>Jacks lost</dt>
              <dd>1 (so far)</dd>
            </div>
          </dl>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="hero__sun" />
          <div className="hero__orbit" />
          <span className="hero__yearmark">EST. 2007 — 2017</span>

          <div className="hero__phone hero__phone--a">
            <Phone phone={getPhone('iphone-4')} scale={0.8} tilt="-10deg" decorative />
          </div>
          <div className="hero__phone hero__phone--b">
            <Phone phone={getPhone('iphone-5s')} scale={0.98} tilt="2deg" decorative />
          </div>
          <div className="hero__phone hero__phone--c">
            <Phone phone={getPhone('iphone-x')} scale={0.9} tilt="9deg" decorative />
          </div>

          <span className="hero__tag hero__tag--one">326 ppi!</span>
          <span className="hero__tag hero__tag--two">Touch ID ✦</span>
          <span className="hero__tag hero__tag--three">no home button</span>
          <span className="hero__note">*not a real museum</span>
        </div>
      </div>
    </section>
  );
}

function Lineup({ selected, onSelect, onFaceoff }) {
  const stripRef = useRef(null);
  const activeCardRef = useRef(null);
  const isFirstScroll = useRef(true);

  useEffect(() => {
    const strip = stripRef.current;
    const card = activeCardRef.current;
    if (!strip || !card) return;

    const maxScroll = strip.scrollWidth - strip.clientWidth;
    if (maxScroll <= 0) return;

    const stripRect = strip.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const centered =
      strip.scrollLeft + (cardRect.left - stripRect.left) - (strip.clientWidth - cardRect.width) / 2;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    strip.scrollTo({
      left: Math.max(0, Math.min(maxScroll, centered)),
      behavior: isFirstScroll.current || reduceMotion ? 'auto' : 'smooth',
    });
    isFirstScroll.current = false;
  }, [selected.id]);

  const featureChips = [
    selected.features.touchId
      ? 'Touch ID'
      : selected.features.faceId
        ? 'Face ID'
        : 'Home button',
    selected.features.headphoneJack ? '3.5 mm jack' : 'No headphone jack',
    `${selected.features.connector} port`,
  ];

  return (
    <section className="section lineup" id="lineup" aria-labelledby="lineup-title">
      <div className="container">
        <SectionHead
          titleId="lineup-title"
          index="01"
          kicker="The Lineup"
          title={
            <>
              Ten iPhones. <em>Zero chill.</em>
            </>
          }
          copy="Tap a specimen to inspect it. Every phone here moved the goalposts, broke the internet, or made your thumb feel something."
        />

        <div
          className="lineup-strip"
          ref={stripRef}
          aria-label="Choose an iPhone to inspect"
        >
          {PHONES.map((phone) => {
            const active = phone.id === selected.id;
            return (
              <button
                key={phone.id}
                ref={active ? activeCardRef : null}
                type="button"
                className={`lineup-card ${active ? 'is-active' : ''}`.trim()}
                style={{ '--card-accent': phone.accent, '--card-ink': phone.ink }}
                aria-pressed={active}
                onClick={() => onSelect(phone.id)}
              >
                <span className="lineup-card__top">
                  <span>{phone.number}</span>
                  <span>{phone.year}</span>
                </span>
                <span className="lineup-card__phone">
                  <Phone phone={phone} scale={0.27} decorative />
                </span>
                <span className="lineup-card__name">{phone.name}</span>
              </button>
            );
          })}
        </div>

        <div
          className="exhibit"
          style={{ '--accent': selected.accent, '--stage-ink': selected.ink }}
        >
          <div className="exhibit__stage" key={`stage-${selected.id}`}>
            <span className="exhibit__ghost" aria-hidden="true">
              {selected.year}
            </span>
            <span className="exhibit__plate">
              Specimen
              <strong>Nº {selected.number}</strong>
            </span>
            <span className="exhibit__badge exhibit__badge--one">{selected.badges[0]}</span>
            <span className="exhibit__badge exhibit__badge--two">{selected.badges[1]}</span>
            <div className="exhibit__phone">
              <Phone
                phone={selected}
                scale={selected.id === 'iphone-x' ? 1.08 : 1.03}
                tilt="-4deg"
                decorative
              />
            </div>
          </div>

          <div className="exhibit__info" key={`info-${selected.id}`} aria-live="polite">
            <div className="exhibit__meta">
              <span>{selected.year}</span>
              <span className="exhibit__meta-dot" />
              <span>{selected.nickname}</span>
              <span className="exhibit__count">
                {selected.number} / {PHONES.length}
              </span>
            </div>
            <h3>{selected.name}</h3>
            <p className="exhibit__tagline">{selected.tagline}</p>
            <p className="exhibit__blurb">{selected.blurb}</p>

            <ul className="exhibit__chips" aria-label="Notable features">
              {featureChips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>

            <div className="exhibit__fact">
              <span className="exhibit__fact-mark" aria-hidden="true">
                ✳
              </span>
              <p>
                <strong>Museum placard</strong>
                {selected.fact}
              </p>
            </div>

            <dl className="spec-grid">
              <div>
                <dt>Display</dt>
                <dd>{selected.display.inches}″</dd>
                <small>
                  {selected.display.resolution} · {selected.display.ppi} ppi
                </small>
              </div>
              <div>
                <dt>Chip</dt>
                <dd>{selected.chip}</dd>
                <small>{formatRam(selected.ramMB)} RAM</small>
              </div>
              <div>
                <dt>Camera</dt>
                <dd>{selected.camera}</dd>
                <small>
                  {selected.id === 'iphone-x' ? 'Wide + telephoto' : 'Single rear lens'}
                </small>
              </div>
              <div>
                <dt>Weight</dt>
                <dd>{selected.weight} g</dd>
                <small>{selected.build}</small>
              </div>
            </dl>

            <div className="exhibit__actions">
              <button
                className="btn btn--dark"
                type="button"
                onClick={() => onFaceoff(selected.id)}
              >
                Face off with this phone
                <ArrowLeftRight size={17} />
              </button>
              <a className="text-link" href="#watchlist">
                More MKBHD videos
                <ArrowDown size={15} />
              </a>
            </div>

            <a
              className="mkbhd-link"
              href={selected.video.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="mkbhd-link__play">
                <Play size={14} fill="currentColor" />
              </span>
              <span className="mkbhd-link__copy">
                <span className="mkbhd-link__eyebrow">
                  MKBHD · {selected.video.note}
                </span>
                <span className="mkbhd-link__title">{selected.video.title}</span>
              </span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faceoff({ aId, bId, onAChange, onBChange, onSwap, onPreset }) {
  const a = getPhone(aId);
  const b = getPhone(bId);

  const rounds = useMemo(
    () =>
      METRICS.map((metric) => {
        const aVal = metric.value(a);
        const bVal = metric.value(b);
        let winner = 0;
        if (aVal !== bVal) {
          winner = metric.higherBetter ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
        }
        const percent = (val) => {
          const raw = (val - metric.min) / (metric.max - metric.min);
          const normalized = metric.higherBetter ? raw : 1 - raw;
          return Math.max(8, Math.min(100, Math.round(normalized * 100)));
        };
        return {
          ...metric,
          winner,
          aText: metric.format(a),
          bText: metric.format(b),
          pctA: percent(aVal),
          pctB: percent(bVal),
        };
      }),
    [a, b],
  );

  const aWins = rounds.filter((round) => round.winner === 1).length;
  const bWins = rounds.filter((round) => round.winner === -1).length;
  const ties = rounds.filter((round) => round.winner === 0).length;
  const champion = aWins === bWins ? null : aWins > bWins ? a : b;
  const margin = Math.abs(aWins - bWins);
  const decisive = aWins + bWins;
  const yearsApart = Math.abs(a.year - b.year);
  const isSweep = margin === decisive && decisive > 0;

  const verdictTitle = champion
    ? `${champion.name} takes the bout, ${Math.max(aWins, bWins)}–${Math.min(aWins, bWins)}.`
    : `Dead even, ${aWins}–${bWins}.`;

  let verdictNote;
  if (!champion) {
    verdictNote = `${ties} ${ties === 1 ? 'round ended' : 'rounds ended'} in a tie. Choose by vibe.`;
  } else if (isSweep) {
    verdictNote = 'A clean sweep. Put the trophy on the shelf.';
  } else if (yearsApart === 0) {
    verdictNote =
      ties > 0
        ? `Same year, different personalities. ${ties} ${ties === 1 ? 'round ended' : 'rounds ended'} in a tie.`
        : 'Same year, different personalities. Not a single tie.';
  } else {
    verdictNote = `${yearsApart} ${yearsApart === 1 ? 'year' : 'years'} apart — and the newer phone does not win every round.`;
  }

  return (
    <section className="faceoff" id="faceoff" aria-labelledby="faceoff-title">
      <div className="container">
        <SectionHead
          dark
          titleId="faceoff-title"
          index="02"
          kicker="The Face-off"
          title={
            <>
              Settle it like it’s <em>2012.</em>
            </>
          }
          copy="Two phones enter. One spec sheet leaves. Pick any pair from the museum and see who wins each round."
        />

        <div className="faceoff__controls">
          <div className="picker">
            <label htmlFor="phone-a">
              <span className="picker__badge">A</span>
              Corner one
            </label>
            <div className="select-wrap">
              <select id="phone-a" value={aId} onChange={(e) => onAChange(e.target.value)}>
                {PHONES.map((phone) => (
                  <option key={phone.id} value={phone.id}>
                    {phone.year} · {phone.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={19} aria-hidden="true" />
            </div>
          </div>

          <button
            className="swap-btn"
            type="button"
            onClick={onSwap}
            aria-label="Swap corner A and corner B"
          >
            <ArrowLeftRight size={20} />
          </button>

          <div className="picker picker--b">
            <label htmlFor="phone-b">
              <span className="picker__badge">B</span>
              Corner two
            </label>
            <div className="select-wrap">
              <select id="phone-b" value={bId} onChange={(e) => onBChange(e.target.value)}>
                {PHONES.map((phone) => (
                  <option key={phone.id} value={phone.id}>
                    {phone.year} · {phone.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={19} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="presets" aria-label="Quick face-off ideas">
          <span>Quick bouts</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              className="preset"
              type="button"
              aria-pressed={a.id === preset.a && b.id === preset.b}
              onClick={() => onPreset(preset.a, preset.b)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="duel">
          <div className="duel__cards">
            <article
              className="duel-card"
              data-year={a.year}
              style={{ '--accent': a.accent, '--ink': a.ink }}
            >
              <span className="duel-card__corner">Corner A</span>
              <div className="duel-card__phone">
                <Phone phone={a} scale={0.68} tilt="-3deg" decorative />
              </div>
              <div className="duel-card__meta">
                <h3>{a.name}</h3>
                <p>
                  {a.year} · {a.nickname}
                </p>
              </div>
            </article>

            <div className="duel__vs" aria-hidden="true">
              VS
            </div>

            <article
              className="duel-card duel-card--b"
              data-year={b.year}
              style={{ '--accent': b.accent, '--ink': b.ink }}
            >
              <span className="duel-card__corner">Corner B</span>
              <div className="duel-card__phone">
                <Phone phone={b} scale={0.68} tilt="3deg" decorative />
              </div>
              <div className="duel-card__meta">
                <h3>{b.name}</h3>
                <p>
                  {b.year} · {b.nickname}
                </p>
              </div>
            </article>
          </div>

          <div className="duel__stats" aria-label="Spec-by-spec comparison">
            {rounds.map((round) => (
              <div className="stat-row" key={round.key}>
                <div
                  className={`stat-side stat-side--a ${round.winner === 1 ? 'is-win' : ''} ${
                    round.winner === 0 ? 'is-tie' : ''
                  }`.trim()}
                >
                  <div className="stat-side__value">
                    <span>{round.aText}</span>
                    {round.winner === 1 && <span className="win-pill">Win</span>}
                  </div>
                  <div className="stat-bar">
                    <span style={{ width: `${round.pctA}%` }} />
                  </div>
                </div>

                <div className="stat-label">
                  {round.label}
                  <small>{round.hint}</small>
                </div>

                <div
                  className={`stat-side stat-side--b ${round.winner === -1 ? 'is-win' : ''} ${
                    round.winner === 0 ? 'is-tie' : ''
                  }`.trim()}
                >
                  <div className="stat-side__value">
                    <span>{round.bText}</span>
                    {round.winner === -1 && <span className="win-pill">Win</span>}
                  </div>
                  <div className="stat-bar">
                    <span style={{ width: `${round.pctB}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="verdict">
            <span className="verdict__icon" aria-hidden="true">
              <Trophy size={23} />
            </span>
            <div className="verdict__copy">
              <span className="verdict__kicker">The verdict</span>
              <h3>{verdictTitle}</h3>
              <p>{verdictNote}</p>
            </div>
            <div className="verdict__score" aria-hidden="true">
              <div>
                <span>A</span>
                <strong>{aWins}</strong>
              </div>
              <i>:</i>
              <div>
                <span>B</span>
                <strong>{bWins}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const thumbUrl = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

function handleThumbError(event, id) {
  const image = event.currentTarget;
  image.onerror = null;
  image.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function Watchlist() {
  return (
    <section className="section watchlist" id="watchlist" aria-labelledby="watchlist-title">
      <div className="container">
        <SectionHead
          titleId="watchlist-title"
          index="03"
          kicker="The Watchlist"
          title={
            <>
              Required viewing, <em>courtesy of MKBHD.</em>
            </>
          }
          copy="No old-iPhone rabbit hole is complete without Marques Brownlee. Start with the full retrospective, then fall into the classic reviews."
        />

        <div className="video-grid">
          {VIDEOS.map((video) => (
            <a
              key={video.id}
              className={`video-card ${video.featured ? 'video-card--featured' : ''}`.trim()}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${video.title} — MKBHD, ${video.year}. Watch on YouTube.`}
            >
              <div className="video-card__media">
                <img
                  src={thumbUrl(video.id)}
                  alt=""
                  loading={video.featured ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={(event) => handleThumbError(event, video.id)}
                />
                <span className="video-card__tag">{video.tag}</span>
                <span className="video-card__play" aria-hidden="true">
                  <Play size={video.featured ? 22 : 18} fill="currentColor" />
                </span>
              </div>
              <div className="video-card__body">
                <p className="video-card__meta">
                  <span>MKBHD</span>
                  <i />
                  <span>{video.year}</span>
                </p>
                <h3>{video.title}</h3>
                <p className="video-card__blurb">{video.blurb}</p>
                <span className="video-card__cta">
                  Watch on YouTube
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="watchlist__note">
          All videos open on YouTube and belong to Marques Brownlee (MKBHD).
        </p>
      </div>
    </section>
  );
}

function Outro({ onSurprise }) {
  return (
    <section className="outro">
      <div className="container">
        <div className="outro__inner">
          <span className="outro__star" aria-hidden="true">
            ✳
          </span>
          <p className="outro__kicker">
            <Sparkles size={15} />
            End of the tour
          </p>
          <h2 className="outro__title">
            The best iPhone is the one <em>you still remember.</em>
          </h2>
          <p className="outro__copy">
            Now go argue with a friend about which home button felt best.
          </p>
          <div className="outro__actions">
            <a className="btn btn--dark" href="#top">
              Back to the top
              <ArrowUpRight size={17} />
            </a>
            <button className="btn btn--outline" type="button" onClick={onSurprise}>
              <Shuffle size={17} />
              Surprise me again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Brand />
          <p>A tiny museum of old iPhones. Built for nostalgia, not benchmarks.</p>
        </div>
        <div className="footer__meta">
          <p>
            Specs checked against{' '}
            <a href="https://support.apple.com/en-us/108044" target="_blank" rel="noreferrer">
              Apple Support
            </a>{' '}
            and{' '}
            <a
              href="https://everymac.com/systems/apple/iphone/specs/"
              target="_blank"
              rel="noreferrer"
            >
              EveryMac
            </a>
            . RAM figures are third-party reports — Apple never printed them on the box.
          </p>
          <p>
            Videos belong to{' '}
            <a href="https://www.youtube.com/@mkbhd" target="_blank" rel="noreferrer">
              Marques Brownlee (MKBHD)
            </a>
            . Not affiliated with Apple or MKBHD. Made for people who miss the home button.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState('iphone-5s');
  const [compareAId, setCompareAId] = useState('iphone-5s');
  const [compareBId, setCompareBId] = useState('iphone-x');

  const selected = getPhone(selectedId);

  const surpriseMe = () => {
    const currentIndex = PHONES.findIndex((phone) => phone.id === selectedId);
    let nextIndex = Math.floor(Math.random() * PHONES.length);
    if (nextIndex === currentIndex) nextIndex = (nextIndex + 1) % PHONES.length;
    setSelectedId(PHONES[nextIndex].id);
    scrollToId('lineup');
  };

  const chooseA = (id) => {
    if (id === compareBId) {
      setCompareBId(compareAId);
    }
    setCompareAId(id);
  };

  const chooseB = (id) => {
    if (id === compareAId) {
      setCompareAId(compareBId);
    }
    setCompareBId(id);
  };

  const swapCorners = () => {
    setCompareAId(compareBId);
    setCompareBId(compareAId);
  };

  const applyPreset = (a, b) => {
    setCompareAId(a);
    setCompareBId(b);
  };

  const faceoffWith = (id) => {
    if (id === compareBId) {
      setCompareAId(id);
      setCompareBId(compareAId);
    } else {
      setCompareAId(id);
    }
    scrollToId('faceoff');
  };

  return (
    <div className="app" id="top">
      <header className="nav">
        <div className="container nav__inner">
          <Brand />
          <nav className="nav__links" aria-label="Main navigation">
            <a href="#lineup">The Lineup</a>
            <a href="#faceoff">Face-off</a>
            <a href="#watchlist">MKBHD</a>
          </nav>
          <button className="nav__random" type="button" onClick={surpriseMe}>
            <Shuffle size={15} />
            Surprise me
          </button>
        </div>
      </header>

      <main>
        <Hero />
        <Ticker />
        <Lineup selected={selected} onSelect={setSelectedId} onFaceoff={faceoffWith} />
        <Faceoff
          aId={compareAId}
          bId={compareBId}
          onAChange={chooseA}
          onBChange={chooseB}
          onSwap={swapCorners}
          onPreset={applyPreset}
        />
        <Watchlist />
        <Outro onSurprise={surpriseMe} />
      </main>

      <Footer />
    </div>
  );
}
