import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import seqData from '../data/seq.json';

gsap.registerPlugin(ScrollTrigger);
(window as any).__siteReady = true;

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const pad4 = (n: number) => String(n).padStart(4, '0');

/* ─────────────────────────────────────────────
   Background film: a numbered image sequence drawn on a canvas.
   Only a small window of frames is kept decoded, so phones stay within memory.
   ───────────────────────────────────────────── */
type SeqSet = { path: string; count: number; width: number; height: number };

class Sequence {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  set!: SeqSet;
  blobs: (Blob | undefined)[] = [];
  bitmaps = new Map<number, ImageBitmap>();
  decoding = new Set<number>();
  current = 0; // smoothed position, in frames
  target = 0;
  lastDrawn = -1;
  dirty = true;
  token = 0;
  static WINDOW = 10;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false })!;
    this.resize();
  }

  static pick(): SeqSet {
    return innerWidth / innerHeight < 0.8 ? (seqData.mobile as SeqSet) : (seqData.desktop as SeqSet);
  }

  use(set: SeqSet) {
    this.token++;
    this.set = set;
    this.blobs = new Array(set.count);
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
    this.decoding.clear();
    this.dirty = true;
  }

  url(i: number) {
    return `${this.set.path}${pad4(i + 1)}.webp`;
  }

  async fetchFrame(i: number) {
    if (this.blobs[i]) return;
    const token = this.token;
    const res = await fetch(this.url(i));
    if (!res.ok) throw new Error(`frame ${i}`);
    const blob = await res.blob();
    if (token !== this.token) return;
    this.blobs[i] = blob;
    if (Math.abs(i - this.current) <= Sequence.WINDOW) this.decode(i);
  }

  /** Load frames [from, to) with a few parallel requests. */
  async load(from: number, to: number, onProgress?: (done: number, total: number) => void) {
    const total = to - from;
    let next = from;
    let done = 0;
    const worker = async () => {
      while (next < to) {
        const i = next++;
        try {
          await this.fetchFrame(i);
        } catch {
          /* a missing frame is skipped; the nearest loaded one is drawn instead */
        }
        onProgress?.(++done, total);
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  }

  decode(i: number) {
    const blob = this.blobs[i];
    if (!blob || this.bitmaps.has(i) || this.decoding.has(i)) return;
    this.decoding.add(i);
    const token = this.token;
    createImageBitmap(blob)
      .then((bmp) => {
        if (token !== this.token) return bmp.close();
        this.bitmaps.set(i, bmp);
        this.dirty = true;
      })
      .catch(() => {})
      .finally(() => this.decoding.delete(i));
  }

  resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.min(Math.round(innerWidth * dpr), 1920);
    const h = Math.round((w * innerHeight) / innerWidth);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.dirty = true;
    }
  }

  nearest(i: number) {
    for (let d = 0; d <= this.set.count; d++) {
      const a = this.bitmaps.get(i - d);
      if (a) return a;
      const b = this.bitmaps.get(i + d);
      if (b) return b;
    }
  }

  cover(bmp: ImageBitmap, alpha: number) {
    const { width: cw, height: ch } = this.canvas;
    const s = Math.max(cw / bmp.width, ch / bmp.height);
    const w = bmp.width * s;
    const h = bmp.height * s;
    this.ctx.globalAlpha = alpha;
    this.ctx.drawImage(bmp, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  tick() {
    if (!this.set) return;
    const max = this.set.count - 1;
    this.target = Math.max(0, Math.min(max, this.target));
    const diff = this.target - this.current;
    this.current = Math.abs(diff) < 0.01 ? this.target : this.current + diff * 0.14;

    const base = Math.floor(this.current);
    // decode around the playhead, drop what is far away
    for (let i = base - 3; i <= base + Sequence.WINDOW; i++) if (i >= 0 && i <= max) this.decode(i);
    this.bitmaps.forEach((bmp, i) => {
      if (Math.abs(i - base) > Sequence.WINDOW + 4) {
        bmp.close();
        this.bitmaps.delete(i);
      }
    });

    if (!this.dirty && Math.abs(this.current - this.lastDrawn) < 0.005) return;
    const a = this.bitmaps.get(base) ?? this.nearest(base);
    if (!a) return;
    this.cover(a, 1);
    const frac = this.current - base;
    const b = this.bitmaps.get(base + 1);
    if (b && frac > 0.02) this.cover(b, frac);
    this.lastDrawn = this.current;
    this.dirty = false;
    this.canvas.classList.add('is-live');
  }
}

/* ───────────────────────────────────────────── */

const loader = $('#loader')!;
const loaderNum = $('#loader-num')!;

function showAll() {
  gsap.set('[data-reveal], [data-intro]', { opacity: 1, y: 0, clearProps: 'transform' });
  $$('.w').forEach((w) => (w.style.opacity = '1'));
}

function hideLoader() {
  return gsap.to(loader, {
    autoAlpha: 0,
    duration: reduced ? 0 : 0.6,
    ease: 'power2.out',
    onComplete: () => loader.remove(),
  });
}

function splitWords() {
  $$('[data-words]').forEach((el) => {
    const words = (el.textContent || '').trim().split(/\s+/);
    el.textContent = '';
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'w';
      span.textContent = word;
      el.append(span, i < words.length - 1 ? ' ' : '');
    });
  });
}

function initMenu(lenis: Lenis | null) {
  const btn = $('#menu-btn') as HTMLButtonElement | null;
  const menu = $('#menu');
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    // keep keyboard and screen-reader focus inside the open menu
    $('#main')?.toggleAttribute('inert', open);
    open ? lenis?.stop() : lenis?.start();
    if (open) (menu.querySelector('a') as HTMLElement | null)?.focus();
  };
  btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) set(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      set(false);
      btn.focus();
    }
  });
}

function initAnchors(lenis: Lenis | null) {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!;
    const target = id === '#top' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : (target as HTMLElement), { duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
    if (target !== document.body) {
      (target as HTMLElement).setAttribute('tabindex', '-1');
      (target as HTMLElement).focus({ preventScroll: true });
    }
  });
}

function initBrands() {
  const wrap = $('#brands');
  const btn = $('#brands-toggle');
  if (!wrap || !btn) return;
  btn.addEventListener('click', () => {
    const paused = wrap.classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    btn.textContent = paused ? 'Play' : 'Pause';
  });
}

function initVideos() {
  const vids = $$<HTMLVideoElement>('.clip video');
  if (reduced) {
    vids.forEach((v) => {
      v.src = v.dataset.src!;
      v.controls = true;
    });
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        const v = en.target as HTMLVideoElement;
        if (en.isIntersecting) {
          if (!v.src) v.src = v.dataset.src!;
          v.play().catch(() => {});
        } else v.pause();
      });
    },
    { threshold: 0.35 },
  );
  vids.forEach((v) => io.observe(v));
}

function initCounters() {
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const state = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(state, {
      v: end,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => (el.textContent = state.v.toFixed(decimals)),
    });
  });
}

function heroIntro() {
  gsap.set('.hero [data-intro]', { opacity: 1 });
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__word', { opacity: 0, scale: 1.1, duration: 1.6 }, 0)
    .from('.hero__figure', { opacity: 0, y: 48, duration: 1.3 }, 0.15)
    .from('.reticle__outer', { scale: 1.9, rotation: -120, opacity: 0, transformOrigin: '50% 50%', duration: 1.5 }, 0.45)
    .from('.reticle__inner', { scale: 0.3, rotation: 90, opacity: 0, transformOrigin: '50% 50%', duration: 1.3 }, 0.55)
    .from('.reticle__tag', { opacity: 0, duration: 0.25, ease: 'steps(2)', repeat: 3, yoyo: true }, 1.55)
    .from('.hero__title span', { yPercent: 55, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.5)
    .from('.hero__stats > div', { opacity: 0, y: 18, duration: 0.8, stagger: 0.08 }, 0.95)
    .from('.hero__coords, .hero__hint', { opacity: 0, duration: 0.9 }, 1.1);
  return tl;
}

function heroScroll() {
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
      },
    })
    .to('.hero__figure img', { scale: 1.16, transformOrigin: '60% 30%', duration: 1 }, 0)
    .to('.hero__word', { x: () => -innerWidth * 0.14, duration: 1 }, 0)
    .to('.reticle', { scale: 0.6, duration: 0.45, ease: 'power2.inOut' }, 0.05)
    .to('.hero__copy, .hero__hint', { y: -36, opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.3)
    .to('.hero__scrim', { opacity: 0.35, duration: 0.3 }, 0.3)
    .to('.hero__inner', { opacity: 0, scale: 1.1, duration: 0.32, ease: 'power1.in' }, 0.68);
}

function initScroll(seq: Sequence | null) {
  const railNum = $('#rail-num')!;
  const railFill = $('#rail-fill')!;
  const chapter = $('#chapter')!;
  const bg = $('.bg')!;

  // word-by-word reveal
  $$('[data-words]').forEach((el) => {
    gsap.to($$('.w', el), {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true },
    });
  });

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
  });

  initCounters();

  // horizontal case reel on large screens
  const mm = gsap.matchMedia();
  mm.add('(min-width: 64rem) and (min-height: 42rem)', () => {
    const work = $('.work')!;
    const pin = $('.work__pin')!;
    const track = $('.work__track')!;
    work.classList.add('is-reel');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    return () => work.classList.remove('is-reel');
  });

  // chapter label + how dark the film is behind each section
  $$<HTMLElement>('[data-chapter]').forEach((sec) => {
    const shade = Number(sec.dataset.shade ?? 0.5);
    const enter = () => {
      chapter.textContent = sec.dataset.chapter!;
      gsap.to(bg, { '--shade': shade, duration: 0.8, overwrite: true });
    };
    ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%', onEnter: enter, onEnterBack: enter });
  });

  // the sticky bar steps aside while the big contact buttons are on screen
  const bar = $('.cta-bar');
  if (bar) {
    ScrollTrigger.create({
      trigger: '.contact__actions',
      start: 'top 92%',
      end: 'bottom top',
      onToggle: (self) => bar.classList.toggle('is-hidden', self.isActive),
    });
  }

  // map scroll position to a film frame through the [data-seq] anchors
  let anchors: { y: number; f: number }[] = [];
  const measure = () => {
    const max = ScrollTrigger.maxScroll(window);
    anchors = $$<HTMLElement>('[data-seq]')
      .map((el) => ({
        y: Math.max(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.5),
        f: Number(el.dataset.seq),
      }))
      .filter((a) => a.y < max);
    anchors[0].y = 0;
    anchors.push({ y: max, f: 1 });
  };
  const frameAt = (y: number) => {
    for (let i = 1; i < anchors.length; i++) {
      if (y <= anchors[i].y) {
        const a = anchors[i - 1];
        const b = anchors[i];
        const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
        return a.f + (b.f - a.f) * t;
      }
    }
    return 1;
  };
  ScrollTrigger.addEventListener('refresh', measure);
  measure();

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const f = frameAt(self.scroll());
      railFill.style.setProperty('--p', self.progress.toFixed(4));
      if (seq) {
        seq.target = f * (seq.set.count - 1);
        railNum.textContent = pad4(Math.round(seq.target) + 1);
      }
    },
  });
}

async function start() {
  splitWords();
  initBrands();
  initVideos();

  if (reduced) {
    initMenu(null);
    initAnchors(null);
    showAll();
    hideLoader();
    return;
  }

  history.scrollRestoration = 'manual';
  ScrollTrigger.config({ ignoreMobileResize: true });

  // smooth wheel scrolling on desktop; phones keep their native scroll
  let lenis: Lenis | null = null;
  if (finePointer) {
    lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  initMenu(lenis);
  initAnchors(lenis);

  const canvas = $<HTMLCanvasElement>('#seq')!;
  const hasBitmaps = 'createImageBitmap' in window;
  const seq = hasBitmaps ? new Sequence(canvas) : null;
  let setInUse = Sequence.pick();

  if (seq) {
    seq.use(setInUse);
    gsap.ticker.add(() => seq.tick());
    addEventListener('resize', () => {
      seq.resize();
      const next = Sequence.pick();
      if (next !== setInUse) {
        setInUse = next;
        seq.use(next);
        seq.load(0, next.count);
      }
    });
  }

  // preload: the portrait and the opening frames
  const first = seq ? Math.min(seq.set.count, Math.ceil(seq.set.count * 0.1)) : 0;
  const portrait = $<HTMLImageElement>('.hero__figure img')!;
  let shown = 0;
  const progress = { v: 0 };
  const setProgress = (p: number) => {
    gsap.to(progress, {
      v: Math.max(progress.v, p),
      duration: 0.3,
      overwrite: true,
      onUpdate: () => {
        shown = Math.max(shown, Math.round(progress.v * 100));
        loaderNum.textContent = String(shown).padStart(3, '0');
      },
    });
  };
  const ready = Promise.all([
    portrait.complete ? Promise.resolve() : portrait.decode().catch(() => {}),
    seq ? seq.load(0, first, (d, t) => setProgress((d / t) * 0.95)) : Promise.resolve(),
    (document as any).fonts?.ready ?? Promise.resolve(),
  ]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 6000))]);
  setProgress(1);

  heroScroll();
  initScroll(seq);
  ScrollTrigger.refresh();
  const deep = location.hash && location.hash !== '#top' ? $(location.hash) : null;
  if (deep) {
    // opened on a section link: skip the intro and go there
    gsap.set('.hero [data-intro]', { opacity: 1 });
    deep.scrollIntoView();
    ScrollTrigger.update();
    await hideLoader();
  } else {
    window.scrollTo(0, 0);
    await hideLoader();
    heroIntro();
  }

  // the rest of the film loads quietly in the background
  seq?.load(first, seq.set.count);
}

start();
