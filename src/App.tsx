import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Menu,
  Music2,
  Play,
  Send,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { reels, reelCategories, type Reel, type ReelCategory } from '@/data/reels';

const CONTACT_EMAIL = 'abeltegegn191@gmail.com';
const EMAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=Short-Form%20Video%20Editing%20Inquiry`;
const TELEGRAM_URL = 'https://t.me/afnin11';
const TIKTOK_URL = 'https://www.tiktok.com/@abelruach';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    quote: 'They found the story inside a messy brief and made it feel effortless. Our launch video became the ad everyone kept sending around.',
    name: 'Maya Chen',
    role: 'Founder, Lumen Objects',
    initials: 'MC',
  },
  {
    quote: 'The rare editor who understands attention without making everything feel loud. Every cut has a reason, and the numbers followed.',
    name: 'Jordan Ellis',
    role: 'Creator, Northstar Studio',
    initials: 'JE',
  },
  {
    quote: 'We gave them three rough ideas and got back a week of content that actually sounded like us. Sharp, thoughtful, and very fast.',
    name: 'Priya Shah',
    role: 'Brand lead, Solace',
    initials: 'PS',
  },
];

function ReelCard({ reel, onOpen, animationDelay }: { reel: Reel; onOpen: (reel: Reel) => void; animationDelay: string }) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${reel.youtubeId}/hqdefault.jpg`;
  const previewUrl = `https://www.youtube.com/embed/${reel.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${reel.youtubeId}`;

  const startPreview = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      setIsPreviewing(true);
    }
  };

  return (
    <article
      className="reel-card-enter group"
      style={{ animationDelay }}
      onMouseEnter={startPreview}
      onMouseLeave={() => setIsPreviewing(false)}
    >
      <div className="reel-frame relative aspect-[9/16] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#121213] shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:border-white/25 group-hover:shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
        <img
          src={thumbnailUrl}
          alt={`${reel.title} thumbnail`}
          className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-500 ${isPreviewing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'}`}
          loading="lazy"
        />
        {isPreviewing && (
          <iframe
            src={previewUrl}
            title={`${reel.title} hover preview`}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
          <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1.5 backdrop-blur-md">{reel.id} / {String(reels.length).padStart(2, '0')}</span>
          <span className="rounded-full border border-flame/50 bg-flame px-2.5 py-1.5 text-ink">{reel.category}</span>
        </div>
        <div className={`pointer-events-none absolute inset-0 z-30 grid place-items-center transition-opacity duration-300 ${isPreviewing ? 'opacity-0' : 'opacity-100'}`}>
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/50 bg-white/15 text-white shadow-2xl backdrop-blur-md">
            <Play size={19} fill="currentColor" className="ml-0.5" />
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpen(reel)}
          className="absolute inset-0 z-40 cursor-pointer"
          aria-label={`Open ${reel.title}`}
        />
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <h3 className="font-display text-lg font-bold tracking-[-0.03em] text-white">{reel.title}</h3>
          <p className="mt-1 text-xs text-white/40">{reel.category}</p>
        </div>
        <span className="whitespace-nowrap pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-flame">Watch reel</span>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | ReelCategory>('All');
  const [activeReel, setActiveReel] = useState<Reel | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactClosing, setContactClosing] = useState(false);
  const [reelClosing, setReelClosing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reelsVisible, setReelsVisible] = useState(false);
  const reelsGridRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = () => setMenuOpen(false);
  const openContact = () => {
    setCopied(false);
    setContactClosing(false);
    setContactOpen(true);
  };
  const closeContact = useCallback(() => {
    if (contactClosing) {
      return;
    }
    setContactClosing(true);
    window.setTimeout(() => {
      setContactOpen(false);
      setContactClosing(false);
    }, 180);
  }, [contactClosing]);
  const openReel = (reel: Reel) => {
    setReelClosing(false);
    setActiveReel(reel);
  };
  const closeReel = useCallback(() => {
    if (reelClosing) {
      return;
    }
    setReelClosing(true);
    window.setTimeout(() => {
      setActiveReel(null);
      setReelClosing(false);
    }, 180);
  }, [reelClosing]);
  const filteredReels = activeCategory === 'All' ? reels : reels.filter((reel) => reel.category === activeCategory);
  const hasOpenOverlay = Boolean(activeReel || contactOpen);

  const handleCopyEmail = async (): Promise<void> => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = CONTACT_EMAIL;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        const didCopy = document.execCommand('copy');
        textArea.remove();
        if (!didCopy) {
          throw new Error('Copy failed');
        }
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const grid = reelsGridRef.current;
    if (!grid || reelsVisible) {
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setReelsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReelsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(grid);

    return () => observer.disconnect();
  }, [reelsVisible]);

  useEffect(() => {
    if (!hasOpenOverlay) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeReel) {
          closeReel();
        }
        if (contactOpen) {
          closeContact();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeReel, closeContact, closeReel, contactOpen, hasOpenOverlay]);

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <header className="absolute inset-x-0 top-0 z-50 px-5 py-5 sm:px-8 lg:px-12">
        <nav className="mx-auto flex max-w-[1240px] items-center justify-between">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Abel Reels home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-flame text-ink shadow-[0_0_24px_rgba(255,112,55,0.2)] transition-transform duration-300 group-hover:rotate-6">
              <Play size={15} fill="currentColor" strokeWidth={2.5} />
            </span>
            <span className="font-display text-[17px] font-bold tracking-[-0.04em]">Abel Reels<span className="text-flame">.</span></span>
          </a>

          <div className="hidden items-center gap-8 text-[12px] font-medium text-white/55 md:flex">
            <a href="#work" className="transition-colors hover:text-white">Selected work</a>
            <a href="#process" className="transition-colors hover:text-white">Process</a>
            <a href="#words" className="transition-colors hover:text-white">Kind words</a>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <button type="button" onClick={openContact} className="button-lift text-[12px] font-medium text-white/65">Let's talk</button>
            <button type="button" onClick={openContact} className="button-lift inline-flex items-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2.5 text-[12px] font-bold text-ink">
              Hire me <ArrowUpRight size={14} />
            </button>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mx-auto mt-4 max-w-[1240px] rounded-2xl border border-white/10 bg-[#101011]/95 p-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1 text-sm text-white/70">
              <a href="#work" onClick={closeMenu} className="rounded-xl px-4 py-3 hover:bg-white/5 hover:text-white">Selected work</a>
              <a href="#process" onClick={closeMenu} className="rounded-xl px-4 py-3 hover:bg-white/5 hover:text-white">Process</a>
              <a href="#words" onClick={closeMenu} className="rounded-xl px-4 py-3 hover:bg-white/5 hover:text-white">Kind words</a>
              <button type="button" onClick={() => { closeMenu(); openContact(); }} className="button-press mt-2 inline-flex items-center justify-between rounded-xl bg-flame px-4 py-3 text-left font-bold text-ink">Hire me <ArrowUpRight size={16} /></button>
            </div>
          </div>
        )}
      </header>

      <section id="top" className="relative isolate px-5 pb-16 pt-36 sm:px-8 sm:pb-24 sm:pt-44 lg:px-12 lg:pt-52">
        <div className="hero-grid absolute inset-0 -z-20 opacity-60" />
        <div className="hero-glow absolute left-1/2 top-0 -z-10 h-[520px] w-[780px] -translate-x-1/2 opacity-70" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent" />
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[850px]">
            <div className="hero-reveal hero-reveal-1 mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-flame sm:text-[11px]">
              <span className="h-px w-8 bg-flame" />
              Short-form editor & director
            </div>
            <h1 className="hero-reveal hero-reveal-2 font-display text-[clamp(3.8rem,12vw,9.6rem)] font-black leading-[0.82] tracking-[-0.08em] text-white">
              Make them<br />
              <span className="text-white/35">stop.</span> <span className="text-flame">watch.</span>
            </h1>
            <div className="mt-9 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <p className="hero-reveal hero-reveal-3 max-w-[430px] text-[15px] leading-7 text-white/60 sm:text-[17px] sm:leading-8">
                I turn sharp ideas into short-form films people pause, watch, and share.
              </p>
              <a href="#work" className="hero-reveal hero-reveal-4 group inline-flex w-fit items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-white">
                See the work
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-transform group-hover:-translate-y-0.5 group-hover:border-flame group-hover:bg-flame group-hover:text-ink">
                  <ArrowDown size={15} />
                </span>
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-3 border-t border-white/10 pt-5 sm:mt-28 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-10">
            <div className="flex items-center gap-3 text-[11px] font-medium text-white/45">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-flame" /></span>
              Currently booking select projects for Q1
            </div>
            <div className="text-[11px] font-medium text-white/35">Based everywhere / working globally</div>
            <div className="flex items-center gap-1 text-flame" aria-label="5 star rating">
              {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={12} fill="currentColor" strokeWidth={1.5} />)}
              <span className="ml-2 text-[11px] text-white/45">5.0 / 5.0</span>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-flame">01 / Selected work</p>
              <h2 className="font-display text-4xl font-bold tracking-[-0.055em] text-white sm:text-6xl">Reels that earn<br /><span className="text-white/35">the replay.</span></h2>
            </div>
            <p className="max-w-[290px] text-sm leading-6 text-white/45">Hover to preview, tap to watch. Browse the work by the kind of attention it is built to earn.</p>
          </div>

          <div className="filter-scroll mb-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter reels by category">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`category-filter-button button-press relative isolate shrink-0 rounded-full border px-4 py-2.5 text-xs font-bold ${activeCategory === 'All' ? 'border-flame text-ink' : 'border-white/10 bg-white/[0.04] text-white/55 hover:border-white/25 hover:text-white'}`}
              aria-pressed={activeCategory === 'All'}
            >
              <span className={`category-filter-indicator ${activeCategory === 'All' ? 'is-active' : ''}`} />
              <span className="relative z-10">All <span className="ml-1 text-[10px] opacity-60">{reels.length}</span></span>
            </button>
            {reelCategories.map((category) => {
              const categoryCount = reels.filter((reel) => reel.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`category-filter-button button-press relative isolate shrink-0 rounded-full border px-4 py-2.5 text-xs font-bold ${activeCategory === category ? 'border-flame text-ink' : 'border-white/10 bg-white/[0.04] text-white/55 hover:border-white/25 hover:text-white'}`}
                  aria-pressed={activeCategory === category}
                >
                  <span className={`category-filter-indicator ${activeCategory === category ? 'is-active' : ''}`} />
                  <span className="relative z-10">{category} <span className="ml-1 text-[10px] opacity-60">{categoryCount}</span></span>
                </button>
              );
            })}
          </div>

          <div ref={reelsGridRef} className={`grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-y-16 ${reelsVisible ? 'reels-grid-visible' : ''}`} key={activeCategory}>
            {filteredReels.map((reel, index) => <ReelCard key={reel.id} reel={reel} animationDelay={`${index * 60}ms`} onOpen={openReel} />)}
          </div>
        </div>
      </section>

      <section id="process" className="border-y border-white/10 bg-[#0d0d0e] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-flame">02 / The approach</p>
            <h2 className="font-display max-w-[440px] text-4xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Good content<br /><span className="text-white/35">feels inevitable.</span></h2>
            <p className="mt-7 max-w-[360px] text-sm leading-7 text-white/45">No filler. No trend-chasing for its own sake. Just a clear idea, a considered edit, and the kind of opening frame that does its job.</p>
          </div>
          <div className="grid gap-0">
            {[['01', 'Find the friction', 'We get to the real reason someone should care — then make that the first three seconds.'], ['02', 'Build the rhythm', 'Every cut earns its place. Sound, pacing, and motion work together to keep attention moving.'], ['03', 'Make it feel like you', 'The goal is not more content. It is a recognizable point of view people want to come back to.']].map(([number, title, copy]) => (
              <div key={number} className="grid gap-5 border-t border-white/10 py-6 sm:grid-cols-[56px_180px_1fr] sm:items-start sm:gap-8">
                <span className="font-mono text-xs text-flame">{number}</span>
                <h3 className="font-display text-xl font-bold tracking-[-0.04em] text-white">{title}</h3>
                <p className="max-w-[320px] text-sm leading-6 text-white/45">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="words" className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-flame">03 / Kind words</p>
              <h2 className="font-display text-4xl font-bold tracking-[-0.055em] sm:text-6xl">Nice things<br /><span className="text-white/35">people said.</span></h2>
            </div>
            <div className="hidden items-center gap-2 text-xs text-white/35 sm:flex"><Sparkles size={14} className="text-flame" /> No anonymous testimonials here.</div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <figure key={testimonial.name} style={{ animationDelay: `${index * 80}ms` }} className="reveal-card flex min-h-[290px] flex-col justify-between rounded-[1.35rem] border border-white/10 bg-[#101011] p-6 transition-transform hover:-translate-y-1 sm:p-8">
                <div>
                  <div className="mb-8 flex gap-1 text-flame" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={13} fill="currentColor" strokeWidth={1.5} />)}
                  </div>
                  <blockquote className="font-display text-[21px] font-medium leading-[1.25] tracking-[-0.04em] text-white/90">“{testimonial.quote}”</blockquote>
                </div>
                <figcaption className="mt-10 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-flame text-xs font-black text-ink">{testimonial.initials}</span>
                  <span><strong className="block text-sm font-bold text-white">{testimonial.name}</strong><span className="mt-0.5 block text-xs text-white/40">{testimonial.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 pt-4 sm:px-8 lg:px-12">
        <div className="reveal-card mx-auto max-w-[1240px] overflow-hidden rounded-[1.6rem] bg-flame px-6 py-14 text-ink sm:px-12 sm:py-20 lg:px-20">
          <div className="relative z-10 flex flex-col justify-between gap-10 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-ink/60">04 / Your turn</p>
              <h2 className="font-display max-w-[650px] text-5xl font-black leading-[0.9] tracking-[-0.07em] sm:text-7xl">Leave a little<br />love behind.</h2>
              <p className="mt-6 max-w-[370px] text-sm leading-6 text-ink/70">Worked together? A few honest words help the next good project find its way here.</p>
            </div>
            <a href="https://forms.google.com/" target="_blank" rel="noreferrer" className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-transform hover:-translate-y-1">
              Leave a testimonial <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-14 flex items-center justify-between border-t border-ink/15 pt-5 text-[11px] font-medium text-ink/55">
            <span>Abel Reels studio / 2026</span>
            <span>Made for the scroll</span>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-8 pt-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-8 border-t border-white/10 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-flame">Start a conversation</p>
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-white">Have a good idea?</h2>
              <button type="button" onClick={openContact} className="button-lift mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                Get in touch <ArrowUpRight size={14} className="text-flame" />
              </button>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
              <a href={EMAIL_HREF} className="group">
                <span className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35"><Mail size={12} className="text-flame" /> Email</span>
                <span className="break-all text-sm text-white/75 transition-colors group-hover:text-white">{CONTACT_EMAIL}</span>
              </a>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="group">
                <span className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35"><Send size={12} className="text-flame" /> Telegram</span>
                <span className="text-sm text-white/75 transition-colors group-hover:text-white">@afnin11</span>
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="group">
                <span className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35"><Music2 size={12} className="text-flame" /> TikTok</span>
                <span className="text-sm text-white/75 transition-colors group-hover:text-white">@abelruach</span>
              </a>
            </div>
          </div>
          <div className="mb-8 inline-flex max-w-full items-start gap-2 rounded-full border border-flame/20 bg-flame/[0.06] px-3 py-2 text-[11px] leading-5 text-white/55 sm:items-center">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-flame shadow-[0_0_8px_rgba(255,112,55,0.8)] sm:mt-0" />
            Available for new projects • Replies within 2 hours • Worldwide remote
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-white/75"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-flame"><Play size={11} fill="currentColor" /></span><span className="font-display font-bold tracking-[-0.03em]">Abel Reels<span className="text-flame">.</span></span></div>
            <span>© {new Date().getFullYear()} Abel Reels. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {contactOpen && (
        <div
          className={`modal-overlay fixed inset-0 z-[110] grid place-items-center bg-black/80 p-5 backdrop-blur-md ${contactClosing ? 'modal-overlay-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Contact Abel Reels"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeContact();
            }
          }}
        >
          <div className={`modal-panel relative w-full max-w-md rounded-[1.5rem] border border-white/15 bg-[#111112] p-6 shadow-[0_24px_100px_rgba(0,0,0,0.7)] sm:p-8 ${contactClosing ? 'modal-panel-closing' : ''}`}>
            <button
              type="button"
              onClick={closeContact}
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-flame hover:bg-flame hover:text-ink"
              aria-label="Close contact options"
            >
              <X size={17} />
            </button>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-flame">Let's work together</p>
            <h2 className="max-w-[280px] font-display text-4xl font-bold leading-[0.95] tracking-[-0.06em] text-white">Make something worth stopping for.</h2>
            <p className="mt-5 max-w-[330px] text-sm leading-6 text-white/45">Choose the easiest way to reach Abel and share what you are building.</p>
            <div className="mt-8 grid gap-3">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 transition-colors hover:border-flame/50 hover:bg-flame/10">
                <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-flame text-ink"><Send size={16} /></span><span><strong className="block text-sm text-white">Telegram</strong><span className="text-xs text-white/40">@afnin11</span></span></span>
                <ArrowUpRight size={17} className="text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame" />
              </a>
              <a href={EMAIL_HREF} className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 transition-colors hover:border-flame/50 hover:bg-flame/10">
                <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-flame"><Mail size={16} /></span><span><strong className="block text-sm text-white">Email</strong><span className="text-xs text-white/40">{CONTACT_EMAIL}</span></span></span>
                <ArrowUpRight size={17} className="text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame" />
              </a>
              <button type="button" onClick={handleCopyEmail} className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-left transition-colors hover:border-flame/50 hover:bg-flame/10">
                <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-flame">{copied ? <Check size={16} /> : <Copy size={16} />}</span><span><strong className="block text-sm text-white">{copied ? 'Copied!' : 'Copy email'}</strong><span className="text-xs text-white/40">{CONTACT_EMAIL}</span></span></span>
                {copied ? <Check size={17} className="text-flame" /> : <Copy size={17} className="text-white/40 transition-colors group-hover:text-flame" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeReel && (
        <div
          className={`modal-overlay fixed inset-0 z-[100] grid place-items-center bg-black/85 p-5 backdrop-blur-md ${reelClosing ? 'modal-overlay-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeReel.title} video`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeReel();
            }
          }}
        >
          <div className={`modal-panel relative w-[min(88vw,420px)] ${reelClosing ? 'modal-panel-closing' : ''}`}>
            <button
              type="button"
              onClick={closeReel}
              className="absolute -right-2 -top-12 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-flame hover:bg-flame hover:text-ink sm:-right-12 sm:top-0"
              aria-label="Close video"
            >
              <X size={17} />
            </button>
            <div className="reel-frame relative aspect-[9/16] overflow-hidden rounded-[1.35rem] border border-white/20 bg-[#121213] shadow-[0_24px_100px_rgba(0,0,0,0.7)]">
              <iframe
                src={`https://www.youtube.com/embed/${activeReel.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={activeReel.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold tracking-[-0.03em] text-white">{activeReel.title}</h2>
                <p className="mt-1 text-xs text-white/45">{activeReel.category}</p>
              </div>
              <span className="rounded-full border border-flame/50 bg-flame px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">Full reel</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
