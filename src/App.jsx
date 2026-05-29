import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Camera,
  ExternalLink,
  Flame,
  Instagram,
  Menu,
  Play,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';

const socials = {
  youtube: 'https://www.youtube.com/@pokebob6',
  instagram: 'https://www.instagram.com/pokebob6',
  tiktok: 'https://www.tiktok.com/@pokebob6',
  facebook: 'https://www.facebook.com/profile.php?id=61573338998793',
  xhs: 'https://www.xiaohongshu.com/search_result?keyword=Pokebob6',
  whatsapp: 'https://wa.me/601128770158',
};

const socialLinks = [
  { label: 'Instagram', href: socials.instagram, icon: Instagram },
  { label: 'YouTube', href: socials.youtube, icon: Play },
  { label: 'TikTok', href: socials.tiktok, initials: 'TT' },
  { label: 'Facebook', href: socials.facebook, initials: 'FB' },
  { label: '小红书', href: socials.xhs, initials: 'XHS' },
  { label: 'WhatsApp', href: socials.whatsapp, icon: Users },
];

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Content', href: '#content' },
  { label: 'Shop', href: '#shop' },
  { label: 'Community', href: '#community' },
  { label: 'Contact', href: '#contact' },
];

const contentCards = [
  {
    label: 'YouTube',
    title: 'Latest YouTube Short',
    text: 'Watch the newest Pokebob short for quick Pokémon TCG content and collector moments.',
    href: 'https://www.youtube.com/shorts/riPguLVEl0M',
    cta: 'Watch on YouTube',
    thumbnail: 'https://img.youtube.com/vi/riPguLVEl0M/hqdefault.jpg',
    icon: Play,
  },
  {
    label: 'Instagram',
    title: 'Latest Instagram Reel',
    text: 'Catch the latest Pokebob reel with quick updates, pulls, and community-ready highlights.',
    href: 'https://www.instagram.com/p/DY1Mw4joqqP/',
    cta: 'View on Instagram',
    icon: Instagram,
  },
  {
    label: 'TikTok',
    title: 'Latest TikTok Video',
    text: 'Fast Pokebob content for Pokémon fans, collectors, and anyone chasing the next pull.',
    href: 'https://www.tiktok.com/@pokebob6/video/7377654776135191824',
    cta: 'Watch on TikTok',
    initials: 'TT',
    icon: Camera,
  },
];

const shopItems = ['Booster boxes', 'Single cards', 'Sleeves & binders', 'Mystery drops'];

function ImageWithFallback({ src, alt, className, fallback = null }) {
  const [failed, setFailed] = useState(false);

  if (failed) return fallback;

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/[0.88] text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-4" aria-label="Pokebob home">
          <span className="grid h-12 w-16 place-items-center overflow-visible">
            <ImageWithFallback
              src="/images/pokebob-logo-cropped.png"
              alt="Pokebob logo"
              className="h-full w-auto object-contain drop-shadow-[0_8px_18px_rgba(34,199,215,0.42)]"
              fallback={<span className="text-sm font-black text-ink">PB</span>}
            />
          </span>
          <span className="translate-y-0.5 text-lg font-black tracking-wide sm:text-xl">Pokebob</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-white/[0.78] md:flex">
          {navItems.map((item) => (
            <a className="transition hover:text-bolt" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={socials.youtube}
          className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-ink transition hover:bg-bolt md:inline-flex"
        >
          <Play size={16} fill="currentColor" />
          Watch
        </a>

        <button
          className="grid size-10 place-items-center rounded-full border border-white/20 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Open menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-4 py-4 md:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                className="rounded-lg px-3 py-3 text-sm font-bold text-white/[0.84] transition hover:bg-white/10"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-ink pt-24 text-white">
      <div className="absolute inset-0 -z-10">
        <ImageWithFallback
          src="/images/pokebob-cover.png"
          alt="Pokebob website cover"
          className="h-full w-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(250,204,21,0.22),transparent_34%),linear-gradient(130deg,rgba(18,21,31,0.82),rgba(31,36,51,0.58)_48%,rgba(239,68,68,0.42))]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white shadow-glow backdrop-blur">
            <Sparkles size={16} className="text-bolt" />
            Pokémon TCG content, collecting, and community
          </div>

          <div className="mb-7">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-bolt">Personal IP Brand</p>
            <div className="relative w-fit">
              <div className="absolute inset-x-8 bottom-3 h-8 rounded-full bg-aqua/45 blur-2xl" />
              <ImageWithFallback
                src="/images/pokebob-logo-transparent.png"
                alt="Pokebob logo"
                className="relative h-auto w-full max-w-[420px] object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.42)] sm:max-w-[500px]"
                fallback={<h1 className="text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">Pokebob</h1>}
              />
            </div>
            <h1 className="sr-only">Pokebob</h1>
          </div>

          <p className="max-w-2xl text-xl font-semibold leading-8 text-white/[0.86] sm:text-2xl">
            Pull the hype. Share the chase. Build a Pokémon TCG community for collectors, players, and fans.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary" href={socials.youtube}>
              <Play size={20} fill="currentColor" />
              YouTube
            </a>
            <a className="btn-secondary" href={socials.instagram}>
              <Instagram size={20} />
              Instagram
            </a>
            <a className="btn-ghost" href={socials.tiktok}>
              <span className="text-sm font-black">TT</span>
              TikTok
            </a>
            <a className="btn-ghost" href="#shop">
              <ShoppingBag size={20} />
              Shop Soon
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
          <div className="tcg-card rotate-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-flame">Featured Creator</p>
                <h2 className="mt-2 text-3xl font-black text-ink">Meet Pokebob</h2>
              </div>
              <span className="rounded-full bg-bolt px-3 py-1 text-sm font-black text-ink">PB</span>
            </div>
            <div className="my-7 aspect-[4/3] overflow-hidden rounded-lg border-4 border-ink/10 bg-night">
              <video
                className="h-full w-full object-cover"
                poster="/images/pokebob-profile.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
              >
                <source src="/videos/pokebob-ending.mov" type="video/quicktime" />
                Your browser does not support this video.
              </video>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="stat-pill">Pulls</div>
              <div className="stat-pill">Creator</div>
              <div className="stat-pill">Community</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="eyebrow">About Pokebob</p>
          <h2 className="section-title">A Pokémon TCG brand built around collecting, openings, and community hype.</h2>
        </div>
        <div className="space-y-6 text-lg leading-8 text-slate-700">
          <p>
            Pokebob is a personal brand for Pokémon fans who enjoy the thrill of opening packs, discovering chase cards,
            learning about products, and sharing the hobby with a real community.
          </p>
          <p>
            The brand is ready to grow from content into future Pokémon-related product selling, including TCG products,
            card accessories, collector drops, and community-led events.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Creator-first', Flame],
              ['Collector-friendly', BadgeCheck],
              ['Future shop-ready', Boxes],
            ].map(([label, Icon]) => (
              <div className="feature-tile" key={label}>
                <Icon className="text-flame" size={24} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LatestContent() {
  return (
    <section id="content" className="section bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Latest Content</p>
            <h2 className="section-title max-w-3xl">A flexible feed for YouTube, Instagram, shorts, and future updates.</h2>
          </div>
          <a className="inline-flex items-center gap-2 font-black text-ink transition hover:text-flame" href={socials.youtube}>
            Visit channel
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {contentCards.map((card) => (
            <a className="content-card group block" href={card.href} key={card.title} rel="noreferrer" target="_blank">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-white">
                  {card.label}
                </span>
                {card.initials ? (
                  <span className="text-sm font-black text-aqua">{card.initials}</span>
                ) : (
                  <card.icon className="text-aqua" size={28} />
                )}
              </div>
              <h3 className="text-2xl font-black text-ink">{card.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{card.text}</p>
              <div className="relative mt-8 aspect-video overflow-hidden rounded-lg bg-[linear-gradient(135deg,#12151f,#22c7d7_52%,#facc15)] p-3">
                {card.thumbnail && (
                  <img
                    src={card.thumbnail}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-300 group-hover:scale-105"
                  />
                )}
                <div className="relative flex h-full items-end justify-between gap-3 rounded-md border border-white/30 bg-ink/20 p-4 text-sm font-black text-white backdrop-blur-[1px]">
                  <span>{card.cta}</span>
                  <ExternalLink size={18} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shop() {
  return (
    <section id="shop" className="section overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div>
          <p className="eyebrow text-bolt">Products / Shop</p>
          <h2 className="section-title text-white">Future Pokebob drops are coming soon.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/[0.76]">
            This section is prepared for Pokémon TCG products, single cards, accessories, and special collector drops.
            When your shop is ready, these cards can link to product pages or an online store.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {shopItems.map((item) => (
              <span className="rounded-full border border-white/[0.18] bg-white/[0.08] px-4 py-2 text-sm font-bold" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.14] bg-white/[0.08] p-6 shadow-glow">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-bolt" size={34} />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-white/[0.58]">Shop Status</p>
              <h3 className="text-3xl font-black">Coming Soon</h3>
            </div>
          </div>
          <div className="mt-8 grid gap-3">
            {['TCG product drops', 'Collector accessories', 'Community exclusives'].map((item) => (
              <div className="flex items-center justify-between rounded-lg bg-white p-4 font-black text-ink" key={item}>
                {item}
                <ArrowRight size={18} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow">Community</p>
          <h2 className="section-title">For fans who enjoy the chase together.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Invite fans to follow Pokebob, join conversations, react to pulls, trade stories, and stay close to future
            product announcements.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Openings', 'Box breaks, pack pulls, and chase moments.', Trophy],
            ['Collecting', 'Cards, binders, sets, and collection goals.', Sparkles],
            ['Community', 'Fans, friends, trades, and shared hype.', Users],
          ].map(([title, text, Icon]) => (
            <div className="community-panel" key={title}>
              <Icon className="text-flame" size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-100 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">Contact / Social Links</p>
              <h2 className="section-title">Follow Pokebob and stay ready for the next pull.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[520px]">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a className="social-link" href={link.href} key={link.label}>
                    {Icon ? (
                      <Icon size={20} fill={link.label === 'YouTube' ? 'currentColor' : 'none'} />
                    ) : (
                      <span className="grid h-5 min-w-5 place-items-center text-xs font-black">{link.initials}</span>
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-white/[0.68] sm:flex-row">
        <p className="font-bold">© {new Date().getFullYear()} Pokebob. All rights reserved.</p>
        <p>Pokémon fan content brand. Not affiliated with Nintendo, Game Freak, Creatures, or The Pokémon Company.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <LatestContent />
        <Shop />
        <Community />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
