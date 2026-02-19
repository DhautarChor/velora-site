'use client';

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= CONFIG ================= */

const PRIMARY = "#8052f4";
const SERVER_IP = "velora.example.net";
const SERVER_PORT = "19132";

/* ================= PARTICLES ================= */

function ParticleBackground() {
  type Particle = {
    width: number;
    height: number;
    left: number;
    top: number;
    duration: number;
  };

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated = [...Array(30)].map(() => ({
      width: Math.random() * 200 + 50,
      height: Math.random() * 200 + 50,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 20 + Math.random() * 20
    }));
    setParticles(generated);
  }, []);

  if (!particles.length) return null;

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden opacity-30">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-xl"
          style={{
            width: p.width,
            height: p.height,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: PRIMARY,
            opacity: 0.15,
            animation: `float${i % 3} ${p.duration}s linear infinite`
          }}
        />
      ))}
    </div>
  );
}

/* ================= UI ================= */

function JoinFloating() {
  return (
    <a
      href="#"
      className="fixed bottom-6 right-6 px-6 py-3 rounded-xl shadow-xl z-40 font-semibold"
      style={{ background: PRIMARY }}
    >
      Join Velora — {SERVER_IP}
    </a>
  );
}

type NetworkCardProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

const NetworkCard: React.FC<NetworkCardProps> = ({ children, onClick }) => (

  <motion.div
    whileHover={{ y: -6, scale: onClick ? 1.02 : 1 }}
    onClick={onClick}
    className={`rounded-2xl p-6 border shadow-lg ${onClick ? "cursor-pointer" : ""}`}
    style={{
      background: "linear-gradient(145deg, rgba(128,82,244,0.08), rgba(255,255,255,0.03))",
      borderColor: "rgba(128,82,244,0.25)"
    }}
  >
    {children}
  </motion.div>
);

/* ================= SERVER STATUS ================= */

function StatusBadge() {
  type ServerStatus = {
    online: boolean;
    players?: {
      online?: number;
    };
    debug?: {
      ping?: number;
    };
  };

  const [data, setData] = useState<ServerStatus | null>(null);


  useEffect(() => {
    fetch(`https://api.mcsrvstat.us/2/${SERVER_IP}`)
      .then(r => r.json())
      .then(setData)
      .catch(()=>{});
  }, []);

  if (!data) return <div>Checking Server...</div>;

  return (
    <div className="flex flex-col text-sm">
      <span className="text-green-400 font-semibold">
        {data.online ? "ONLINE" : "OFFLINE"}
      </span>
      {data.online && (
        <>
          <span>{data.players?.online || 0} Players</span>
          <span>Ping: {data.debug?.ping || "--"}ms</span>
        </>
      )}
    </div>
  );
}

/* ================= DISCORD ================= */

function DiscordWidget() {
  return (
    <iframe
      src="https://discord.com/widget?id=1447308100011823246&theme=dark"
      width="100%"
      height="300"
      allowTransparency={true}
      sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
      className="rounded-xl border border-white/10"
    />
  );
}

/* ================= STORE ================= */

type PurchaseButtonProps = {
  link: string;
};

function PurchaseButton({ link }: PurchaseButtonProps) {
  return (
    <a href={link} target="_blank">
      <button
        className="px-5 py-2 rounded-xl font-medium"
        style={{ background: `linear-gradient(135deg, ${PRIMARY}, #5f35d6)` }}
      >
        Purchase
      </button>
    </a>
  );
}

/* ================= NEBULA GLOW ================= */

function NebulaGlow() {
  return (
    <div className="fixed inset-0 -z-25 pointer-events-none overflow-hidden">

      {/* Glow Orb 1 */}
      <div className="nebula nebula-1" />

      {/* Glow Orb 2 */}
      <div className="nebula nebula-2" />

      {/* Glow Orb 3 */}
      <div className="nebula nebula-3" />

      <style jsx global>{`
        .nebula {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(260px);
          opacity: 0;
          background: radial-gradient(circle, #8052f4 0%, rgba(128,82,244,0) 70%);
          animation: nebulaFloat 30s ease-in-out infinite alternate;
        }

      
      `}</style>

    </div>
  );
}

function FloatingSocials() {
  return (
    <div className="fixed left-6 bottom-24 flex flex-col gap-4 z-40">

      {/* Discord */}
      <a
        href="https://discord.gg/mKq7MDX8bQ"
        target="_blank"
        className="bg-white/10 backdrop-blur-md border border-purple-400/20 p-3 rounded-xl hover:scale-110 hover:shadow-purple-500/40 transition shadow-lg"

      >
        <img src="/icons/discord.png" className="w-6 h-6" />
      </a>

      {/* Twitter / X */}
      <a
        href="https://x.com/VeloraMCBE"
        target="_blank"
        className="bg-white/10 backdrop-blur-md border border-purple-400/20 p-3 rounded-xl hover:scale-110 hover:shadow-purple-500/40 transition shadow-lg"

      >
        <img src="/icons/twitter.png" className="w-6 h-6" />
      </a>

      {/* YouTube */}
      <a
        href="https://www.youtube.com/@VeloraMC"
        target="_blank"
        className="bg-white/10 backdrop-blur-md border border-purple-400/20 p-3 rounded-xl hover:scale-110 hover:shadow-purple-500/40 transition shadow-lg"

      >
        <img src="/icons/youtube.png" className="w-6 h-6" />
      </a>

      {/* TikTok */}
      <a
        href="https://www.tiktok.com/@veloramc"
        target="_blank"
        className="bg-white/10 backdrop-blur-md border border-purple-400/20 p-3 rounded-xl hover:scale-110 hover:shadow-purple-500/40 transition shadow-lg"

      >
        <img src="/icons/tiktok.png" className="w-6 h-6" />
      </a>

      {/* FAQ */}
      <a
        href="https://discord.com/channels/1447308100011823246/1447320597351633099"
        target="_blank"
        className="bg-white/10 backdrop-blur-md border border-purple-400/20 p-3 rounded-xl hover:scale-110 hover:shadow-purple-500/40 transition shadow-lg"

      >
        <img src="/icons/FAQ.png" className="w-6 h-6" />
      </a>

    </div>
  );
}



/* ================= MAIN ================= */

export default function VeloraWebsite() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen text-white relative overflow-hidden">

    

      {/* Background Image */}
<div className="fixed inset-0 -z-30">

  {/* Image */}
<img
  src="/velora-bg.jpeg"
  alt="Background"
  className="absolute inset-0 w-full h-full object-cover blur-lg opacity-10 brightness-30 contrast-125 saturate-75"
/>

{/* Dark Overlay */}
<div className="absolute inset-0 bg-black/80" />


</div>



      <JoinFloating />
      <FloatingSocials />

      <div className="flex justify-between items-center px-10 py-6 border-b border-white/10">
        <h1 style={{ color: PRIMARY }} className="font-bold text-xl">
          Velora Network
        </h1>

        <div className="flex gap-6 text-sm">
          {["home","news","careers","terms","privacy","help","store"].map(p => (
            <button key={p} onClick={() => setPage(p)} className="hover:text-purple-300">
              {p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="p-10 max-w-6xl mx-auto space-y-10 relative">
  <AnimatePresence mode="wait">

    {page === "home" && (
      <motion.div
        key="home"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <HomePage />
      </motion.div>
    )}

    {page === "news" && (
      <motion.div
        key="news"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <NewsPage />
      </motion.div>
    )}

    {page === "careers" && (
      <motion.div
        key="careers"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <CareersPage />
      </motion.div>
    )}

    {page === "terms" && (
      <motion.div
        key="terms"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <TermsPage />
      </motion.div>
    )}

    {page === "privacy" && (
      <motion.div
        key="privacy"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <PrivacyPage />
      </motion.div>
    )}

    {page === "help" && (
      <motion.div
        key="help"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <HelpPage />
      </motion.div>
    )}

    {page === "store" && (
      <motion.div
        key="store"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <StorePage />
      </motion.div>
    )}

  </AnimatePresence>
</div>

    </div>
  );
}

/* ================= PAGES ================= */

function HomePage() {
  return (
    <div className="space-y-8">
      <NetworkCard>
        <h2 className="text-3xl font-bold mb-3">Welcome to Velora</h2>
        <p>
          Official website of Velora, an upcoming Minecraft server available on Win10-11, iOS, Android, PlayStation, Xbox & Nintendo.
        </p>
      </NetworkCard>

      <NetworkCard>
        <h3 style={{ color: PRIMARY }}>Server Connection</h3>
        <p>IP: {SERVER_IP}</p>
        <p>Port: {SERVER_PORT}</p>
      </NetworkCard>

      <NetworkCard>
        <h3 style={{ color: PRIMARY }}>Community & Socials</h3>
        <p>Join our official Discord, YouTube, X (Twitter), and TikTok.</p>
      </NetworkCard>

      <NetworkCard>
        <h3 style={{ color: PRIMARY }}>Terms Disclaimer</h3>
        <p>By using Velora services you agree to the Velora Terms of Service.</p>
      </NetworkCard>

      <DiscordWidget />
      <StatusBadge />
    </div>
  );
}

function NewsPage() {
  type NewsItem = {
    avatar: string;
    author: string;
    content: string;
  };

  const [news, setNews] = React.useState<NewsItem[]>([]);


  React.useEffect(() => {
  fetch("/api/news")
    .then(res => res.json())
    .then(data => {
      if (Array.isArray(data)) {
        setNews(data);
      } else {
        setNews([]);
      }
    })
    .catch(() => setNews([]));
}, []);


  return (
    <NetworkCard>
      <h3 className="text-xl font-bold mb-3">Latest News</h3>

      {news.length === 0 && (
        <p className="opacity-70">No news yet...</p>
      )}

      {Array.isArray(news) && news.map((n, i) => (
  <div key={i} className="border-b border-white/10 py-3 flex gap-3 items-start">

    {/* Avatar */}
    <img
      src={n.avatar}
      alt={n.author}
      className="w-9 h-9 rounded-full border border-white/10"
    />

    {/* Message Content */}
    <div>
      <p className="text-xs text-purple-300 font-semibold">
        {n.author}
      </p>

      <p className="text-sm opacity-90">
        {n.content}
      </p>
    </div>

  </div>
))}

    </NetworkCard>
  );
}


function CareersPage() {
  const [open, setOpen] = useState<string | null>(null);

  const careers = [
    {
  id: "moderation",

  title: "Moderation",

  // This will show OPEN badge (your UI already styles it green)
  status: "OPEN",

  // THIS is the big description block
  desc: `MODS support players and resolve issues friendly, calmly, and professionally.

As Velora's main representatives, MODs protect the community and must be attentive, caring, and engaging.

**What We Are Looking For**

• At least 1+ years moderation experience
• Ability to adapt to guideline & command changes
• Ability to calmly resolve issues & escalate when needed
• Strong determination to enforce ToS
• Good availability & strong connection to Velora community`,


  // Optional — you can remove or keep
  req: "Previous moderation experience preferred",

  form: "https://docs.google.com/forms/d/1BFg3-y_0GplwK1CiCYulbEGJJNImil-M93SbMuqfdl4/viewform"
},
    {
  id: "developer",
  title: "Developer",
  status: "OPEN",
  desc: `Developer:
We’re excited that you’re interested in applying as a developer. This form helps us learn more about your technical skills, problem-solving approach, and how you collaborate within a team. Our developers play a key role in shaping the server’s systems and player experience, so we’re looking for individuals who are reliable, communicative, and committed to building high-quality, maintainable solutions.

**What We Are Looking For**

• The user has at least a two or more of experience in development.
• The user retains knowledge on how to work with Java Nukkit.
• The user can collaborate, problem-solve, and be responsible for their assigned tasks.
• The user is able to demonstrate availability and has a strong connection Velora and its players—interest in helping the community.`,

  req: "Java / Nukkit Development",
  form: "https://docs.google.com/forms/d/1gZkGcOC1qMm2jPirzRn_omMT8XOSDPh4EhJGyfSQv1s/viewform"
},
    {
  id: "Designer",
  title: "Designer",
  status: "OPEN",
  desc: `Designers are responsible for crafting visually engaging assets, ensuring consistent branding, and translating ideas into polished designs that enhance user experience and visual identity.

**What We Are Looking For**

• The user has at least a one or more years of experience in designing.
• The user is able to adapt to theme changes, and be able to somewhat apply contrasting ideas.
• The user can collaborate, adapt, and be responsible for their assigned tasks.
• The user is able to demonstrate availability and has a strong connection to Velora and its players — interest in helping the community.`,

  req: "Portfolio required.",
  form: "https://docs.google.com/forms/d/1b_nzn2xjkbZI3rMsTf0z2eXAI63Ags460kII7Ul0CMY/viewform"
},
    {
  id: "Builder",
  title: "Builder",
  status: "OPEN",
  desc: `Builder:
Builders play an important role in shaping the visual identity and atmosphere of our worlds, and we’re looking for individuals who are detail-oriented, collaborative, and passionate about creating high-quality, original builds.

**What We Are Looking For**

• The user has at least two or more years of experience in building.
• The user is able to adapt to theme changes.
• The user can collaborate, adapt, and be responsible for their assigned tasks.
• The user is able to demonstrate availability and has a strong connection Velora and its players — interest in helping the community.`,

  form: "https://docs.google.com/forms/d/1pf-3_qHJFufzpx4AHdfP_vpL8fXt9igNDf0av-BOL9M/viewform"
}
  ];

  return (
  <div className="space-y-10">

    {/* Careers Hero Header */}
    <div className="space-y-4">

      <h1 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
  Exceptional Starts With You
</h1>


      <p className="text-white/60 max-w-2xl">
        Join Velora and help shape the future of our community.  
        Every role plays a part in building a safe, creative, and professional environment.
      </p>

    </div>


      {careers.map(c => (
        <NetworkCard key={c.id}>
          <div className="cursor-pointer flex justify-between" onClick={() => setOpen(open === c.id ? null : c.id)}>
            <span className="text-xl font-semibold" style={{ color: PRIMARY }}>{c.title}</span>
            <span className="text-sm text-green-400">{c.status}</span>
          </div>

          {open === c.id && (
            <div className="mt-4 space-y-3 text-sm">
              <p className="whitespace-pre-line">
  <b>Description:</b>
  <br />
  <span dangerouslySetInnerHTML={{ __html: c.desc.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>") }} />
</p>


              <p><b>Requirements:</b> {c.req}</p>
              <a href={c.form} target="_blank">
                <button className="px-5 py-2 rounded-xl" style={{ background: PRIMARY }}>
                  Apply via Google Form
                </button>
              </a>
            </div>
          )}
        </NetworkCard>
      ))}
    </div>
  );
}

function HelpPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const openDiscord = () => window.open("https://discord.gg/mKq7MDX8bQ", "_blank");

  const helpCategories = [
    { name: "Account Help", action: openDiscord },
    { name: "Purchase Help", action: openDiscord },
    { name: "Server Issues", action: openDiscord },
    { name: "Report Player", action: openDiscord },
    { name: "Appeal Ban", action: openDiscord }
  ];

  const faqs = [
    { q: "How do I claim my rank?", a: "Email receipt + IGN or use Discord #contact-mod." },
    { q: "How long does support take?", a: "Usually under 12 hours." },
    { q: "I didn’t receive purchase", a: "Contact support with receipt." },
    { q: "How do I report player?", a: "Use Discord ticket." },
    { q: "How do I appeal ban?", a: "Open appeal ticket in Discord." }
  ];

  return (
    <div className="space-y-10">

      <NetworkCard>
        <h3 className="text-xl font-bold text-green-400">⚡ Fastest Support: Discord #contact-mod</h3>
      </NetworkCard>

      <div className="grid md:grid-cols-3 gap-6">
        {helpCategories.map((cat,i) => (
          <NetworkCard key={i} onClick={cat.action}>
            <h3 className="text-lg font-semibold">{cat.name}</h3>
            <p className="text-sm opacity-70 mt-2">
              Click to open support ticket in Discord
            </p>
          </NetworkCard>
        ))}
      </div>

      <NetworkCard>
        <h3 style={{ color: PRIMARY }}>Email Support Template</h3>

        <div className="bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm whitespace-pre-line mt-3">
Subject: Issue Type — IGN — Date

IGN:
Purchase:
Receipt Attached:
Issue Description:
        </div>
      </NetworkCard>

      <div className="space-y-4">
        <h3 className="text-2xl font-bold">FAQ</h3>
        {faqs.map((f,i) => (
          <NetworkCard key={i}>
            <div className="cursor-pointer" onClick={()=> setFaqOpen(faqOpen===i?null:i)}>
              <b>{f.q}</b>
            </div>
            {faqOpen===i && <p className="mt-2 text-sm">{f.a}</p>}
          </NetworkCard>
        ))}
      </div>

      <NetworkCard>
        <p>Support Status: Online</p>
        <p>Average Reply Time: &lt; 12 Hours</p>
      </NetworkCard>

    </div>
  );
}

function TermsPage() {
  return (
    <div className="space-y-10">

      {/* Header */}
      <NetworkCard>
        <h1 className="text-4xl font-bold mb-2">Velora Terms of Service</h1>
        <p className="text-sm opacity-70">Last Updated: 1/4/2026</p>
      </NetworkCard>

      {/* Intro */}
      <NetworkCard>
        <p className="leading-relaxed text-sm">
          These Terms of Service (“Terms”) govern your access to and use of the Velora Minecraft server,
          its associated services, features, and content. By accessing or using Velora, you agree to be
          bound by these Terms and all related policies.
        </p>
      </NetworkCard>

      {/* Definitions */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Definitions
        </h2>

        <div className="space-y-3 text-sm leading-relaxed">
          <p><b>Velora</b> — The Velora Minecraft server and all associated systems, services, and expansions.</p>
          <p><b>Service</b> — All gameplay systems, digital content, platforms, and services provided by Velora.</p>
          <p><b>User</b> — Anyone who connects to or uses the Service.</p>
          <p><b>Virtual Content</b> — Ranks, cosmetics, currencies, and in-game digital items.</p>
          <p><b>License</b> — Limited access permission granted to use the Service.</p>
        </div>
      </NetworkCard>

      {/* Cheats Section */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Cheats, Hacks & Unauthorized Modifications
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>No cheats, hacks, exploits, or unfair advantages.</li>
          <li>No unauthorized software, macros, or automation tools.</li>
          <li>No bypassing anti-cheat or server protections.</li>
          <li>Violations may result in permanent bans without warning.</li>
        </ul>
      </NetworkCard>

      {/* Accounts */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Accounts & Responsibility
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>You are responsible for your account security.</li>
          <li>Accounts and virtual items cannot be sold or transferred.</li>
          <li>Providing false information may result in suspension.</li>
        </ul>
      </NetworkCard>

      {/* Purchases */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Purchases & Virtual Content
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Virtual items have no real-world monetary value.</li>
          <li>Real Money Trading is strictly prohibited.</li>
          <li>All purchases are final unless required by law.</li>
          <li>Items may be revoked during enforcement actions.</li>
        </ul>
      </NetworkCard>

      {/* Conduct */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Community Conduct
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>No harassment, hate speech, or abuse.</li>
          <li>No impersonating staff or players.</li>
          <li>No illegal or harmful content.</li>
        </ul>
      </NetworkCard>

      {/* Security */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Service Integrity & Network Security
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>No DDoS attacks or disruption attempts.</li>
          <li>No vulnerability exploitation.</li>
          <li>Violations may be reported to providers or authorities.</li>
        </ul>
      </NetworkCard>

      {/* Privacy */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Privacy & Data Use
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Velora only logs technical connection data (IP, security logs).</li>
          <li>No selling or marketing use of data.</li>
          <li>Payments handled securely by providers like Stripe.</li>
        </ul>
      </NetworkCard>

      {/* Chargebacks */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Chargebacks & Fraud
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Chargebacks without contacting support may result in permanent bans.</li>
          <li>All virtual content may be revoked.</li>
        </ul>
      </NetworkCard>

      {/* Legal */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          General Legal Provisions
        </h2>

        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Terms may be updated at any time.</li>
          <li>Invalid sections do not void remaining Terms.</li>
        </ul>
      </NetworkCard>

      {/* Contact */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: PRIMARY }}>
          Contact
        </h2>

        <p className="text-sm">
          Questions or concerns: velionahelper@gmail.com
        </p>
      </NetworkCard>

    </div>
  );
}


function PrivacyPage() {
  return (
    <div className="space-y-10">

      {/* Header */}
      <NetworkCard>
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm opacity-70">Last Updated: 2/10/2026</p>
      </NetworkCard>

      {/* Introduction */}
      <NetworkCard>
        <p className="text-sm leading-relaxed">
          Velora (“we”, “us”, or “our”) respects your privacy and is committed to protecting personal data. 
          This Privacy Policy explains how personal data is collected, used, stored, shared, and protected 
          when you use our services, in accordance with the General Data Protection Regulation (GDPR) and 
          Brazil’s Lei Geral de Proteção de Dados (LGPD).
        </p>

        <p className="text-sm leading-relaxed mt-4">
          This Privacy Policy applies to all users of the Velora Service worldwide.
        </p>

        <ul className="list-disc ml-6 text-sm mt-3 space-y-1">
          <li>Users located in the European Economic Area (EEA) under the GDPR, and</li>
          <li>Users located in Brazil under the LGPD, regardless of nationality.</li>
        </ul>

        <p className="text-sm mt-4">
          By using Velora, including any games, servers, or related features (the “Service”), 
          you agree to the practices described in this Privacy Policy.
        </p>
      </NetworkCard>

      {/* Section 1 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          1. Data Controller
        </h2>

        <p className="text-sm">
          Velora has not appointed a separate Data Protection Officer due to the limited scale and nature of its data processing activities.
        </p>

        <p className="text-sm mt-3">
          The individual administrator of the Service acts as the primary contact for all privacy and data protection matters, 
          including the exercise of data subject rights under the GDPR and LGPD.
        </p>

        <p className="text-sm mt-3">
          Email: veloraprivacy@gmail.com
        </p>
      </NetworkCard>

      {/* Section 2 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          2. Data Protection Officer (DPO) / Encarregado
        </h2>

        <p className="text-sm">
          Velora has not appointed a formal Data Protection Officer (DPO) or Encarregado, 
          as the Service does not involve large-scale processing of personal data, 
          systematic monitoring of individuals, or the processing of special categories 
          of personal data as defined under the GDPR and LGPD.
        </p>

        <p className="text-sm mt-3">
          The data controller acts as the primary contact for all data protection matters 
          and can be reached using the contact details above.
        </p>
      </NetworkCard>

      {/* Section 3 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          3. Information We Collect
        </h2>

        <div className="text-sm space-y-4">
          <div>
            <p className="font-semibold">a. Account Information</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Username</li>
              <li>Linked Discord account ID</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">b. Gameplay & Interaction Data</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Virtual purchases</li>
              <li>Player interactions, including public and private messages</li>
            </ul>
            <p className="mt-2">
              Message logs are automatically deleted within 7 days unless retention is required 
              for moderation, security, enforcement, dispute resolution, or legal obligations.
            </p>
          </div>

          <div>
            <p className="font-semibold">c. Device & Connection Data</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>IP address</li>
              <li>Device type</li>
              <li>Operating system</li>
              <li>Hardware identifiers</li>
              <li>Server connection and access logs</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">d. Communications</p>
            <ul className="list-disc ml-6">
              <li>Support requests, feedback, appeals, and reports</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">e. Forms & Applications</p>
            <ul className="list-disc ml-6">
              <li>
                Information submitted through forms or email (e.g., VPN bypass requests, 
                staff or creator applications, appeals)
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">f. Data Sources</p>
            <p>
              Personal data is collected directly from users and may also be received 
              from third-party platforms or services used in connection with the Service, 
              such as Discord, payment processors, or hosting providers.
            </p>
          </div>
        </div>
      </NetworkCard>

      {/* Section 4 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          4. Legal Bases for Processing
        </h2>
        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Performance of a contract</li>
          <li>Legitimate interests</li>
          <li>Legal obligations</li>
          <li>Consent</li>
        </ul>
        <p className="text-sm mt-3">
          Consent may be withdrawn at any time without affecting prior lawful processing.
        </p>
      </NetworkCard>

      {/* Section 5 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          5. How We Use Your Information
        </h2>
        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Provide, operate, and maintain the Service</li>
          <li>Enable gameplay and account functionality</li>
          <li>Enforce rules and Terms of Service</li>
          <li>Respond to support requests and appeals</li>
          <li>Prevent fraud, abuse, and security incidents</li>
          <li>Comply with legal obligations</li>
        </ul>
        <p className="text-sm mt-3">
          Failure to provide required data may limit access to the Service.
        </p>
      </NetworkCard>

      {/* Section 6 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          6. Automated Decision-Making
        </h2>
        <p className="text-sm">
          Velora does not engage in automated decision-making or profiling that produces legal or similarly significant effects.
        </p>
        <p className="text-sm mt-3">
          Automated tools may assist moderation but final decisions are made by humans.
        </p>
      </NetworkCard>

      {/* Section 7 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          7. Information Sharing & Disclosure
        </h2>
        <p className="text-sm mb-3">Personal data is not sold.</p>
        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Service Providers (hosting, analytics, payments, support)</li>
          <li>Legal authorities when required</li>
          <li>Administrative successors if control of the Service changes</li>
        </ul>
        <p className="text-sm mt-3">
          Third parties may act as processors or independent controllers under their own policies.
        </p>
      </NetworkCard>

      {/* Section 8 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          8. International Data Transfers
        </h2>
        <p className="text-sm">
          Personal data may be processed outside your country of residence.
        </p>
        <ul className="list-disc ml-6 text-sm mt-2 space-y-2">
          <li>Adequacy decisions, and/or</li>
          <li>Standard Contractual Clauses (SCCs)</li>
        </ul>
      </NetworkCard>

      {/* Section 9 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          9. Data Retention
        </h2>
        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Account and gameplay data: while account is active</li>
          <li>Message logs: up to 7 days</li>
          <li>Form submissions: up to 30 days</li>
          <li>Moderation/legal data: as required for compliance</li>
        </ul>
        <p className="text-sm mt-3">
          Data is deleted or anonymized when no longer needed.
        </p>
      </NetworkCard>

      {/* Section 10 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          10. Cookies & Tracking
        </h2>
        <p className="text-sm">
          Velora does not use cookies or trackers for advertising or profiling.
        </p>
        <p className="text-sm mt-3">
          Limited technical logs may be used for security and performance.
        </p>
      </NetworkCard>

      {/* Section 11 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          11. Security Measures
        </h2>
        <p className="text-sm">
          Reasonable administrative, technical, and organizational safeguards are implemented to protect personal data.
        </p>
        <p className="text-sm mt-3">
          No system is completely secure.
        </p>
      </NetworkCard>

      {/* Section 12 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          12. Personal Data Breaches
        </h2>
        <p className="text-sm">
          If a breach poses a risk to user rights and freedoms, affected users and authorities will be notified where required by law.
        </p>
      </NetworkCard>

      {/* Section 13 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          13. Your Rights
        </h2>
        <ul className="list-disc ml-6 text-sm space-y-2">
          <li>Confirm processing</li>
          <li>Access data</li>
          <li>Correct data</li>
          <li>Request deletion</li>
          <li>Request anonymization</li>
          <li>Restrict or object to processing</li>
          <li>Request data portability</li>
          <li>Withdraw consent</li>
          <li>Request information on data sharing</li>
        </ul>
        <p className="text-sm mt-3">
          Requests are verified and handled within legally required timeframes.
        </p>
      </NetworkCard>

      {/* Section 14 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          14. Children’s Privacy
        </h2>
        <p className="text-sm">
          The Service is not intended for children under 13.
        </p>
        <p className="text-sm mt-3">
          Data collected in violation of age limits will be deleted promptly.
        </p>
      </NetworkCard>

      {/* Section 15 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          15. Data Requests
        </h2>
        <p className="text-sm">
          Please email veloraprivacy@gmail.com to request your data.
        </p>
      </NetworkCard>

      {/* Section 16 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          16. Changes to This Policy
        </h2>
        <p className="text-sm">
          This Privacy Policy may be updated periodically.
        </p>
        <p className="text-sm mt-3">
          Material changes will be communicated through the Service.
        </p>
      </NetworkCard>

      {/* Section 17 */}
      <NetworkCard>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "#8b5cf6" }}>
          17. Contact
        </h2>
        <p className="text-sm">
          veloraprivacy@gmail.com
        </p>
      </NetworkCard>

    </div>
  );
}



function StorePage() {
  const ranks = [
    {
      name: "VIP",
      price: "$3.99",
      sub: "Permanent",
      link: "https://stripe-link-rank1",
      perks: [
        "2s Chat Cooldown",
        "x3 Capes",
        "30m Event Host Cooldown",
        "x3 Killphrases"
      ]
    },
    {
      name: "MVP",
      price: "$6.99",
      sub: "Permanent",
      link: "https://stripe-link-rank2",
      perks: [
        "2s Chat Cooldown",
        "x3 Capes",
        "30m Event Host Cooldown",
        "x3 Killphrases"
      ]
    },
    {
      name: "Booster",
      price: "SEE FAQ",
      sub: "Permanent",
      link: "https://stripe-link-rank3",
      perks: [
        "2s Chat Cooldown",
        "x3 Capes",
        "25m Event Host Cooldown",
        "x3 Killphrases"
      ]
    },
    {
      name: "MVP+",
      price: "$9.99",
      sub: "Permanent",
      link: "https://stripe-link-rank4",
      perks: [
        "1s Chat Cooldown",
        "x3 Capes",
        "20m Event Host Cooldown",
        "x3 Killphrases"
      ]
    },
    {
      name: "VALOR",
      price: "$12.99",
      sub: "Monthly",
      popular: true,
      link: "https://stripe-link-rank5",
      perks: [
        "0.5s Chat Cooldown",
        "x4 Capes",
        "x5 Killphrases",
        "10m Event Host Cooldown",
        "Fly ability",
        "Change Rank Color",
        "Change Tag every three weeks"
      ]
    }
  ];

  return (
  <div className="space-y-10">

    <h2 className="text-3xl font-bold">Velora Store</h2>

    {/* RANK CARDS */}
    <div className="grid md:grid-cols-3 gap-8">

      {ranks.map((rank, i) => (
        <div
          key={i}
          className="relative rounded-2xl border border-purple-400/40 p-7 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden"
        >

          {/* POPULAR RIBBON */}
          {rank.popular && (
            <div className="absolute top-4 right-[-45px] rotate-45 bg-purple-600 text-white text-xs font-bold px-16 py-1 shadow-lg">
              POPULAR
            </div>
          )}

          {/* NAME */}
          <h3 className="text-xl font-bold text-purple-400">
            {rank.name}
          </h3>

          {/* PRICE */}
          <div className="mt-3">
            <p className="text-4xl font-bold">
              {rank.price}
            </p>
            <p className="text-sm opacity-70">
              {rank.sub}
            </p>
          </div>

          {/* BUTTON */}
          <a href={rank.link} target="_blank">
            <button className="mt-6 w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-500 to-purple-700 hover:scale-[1.02] transition">
              Purchase
            </button>
          </a>

          {/* DIVIDER */}
          <div className="h-px bg-white/10 my-6" />

          {/* PERKS */}
          <ul className="space-y-2 text-sm opacity-90">
            {rank.perks.map((perk, pIndex) => (
              <li key={pIndex} className="flex gap-2">
                <span>•</span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>

        </div>
      ))}

    </div>

    <div className="mt-10 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6">

      <p className="text-center text-sm opacity-70 mb-5">
        Secure Payments Supported
      </p>

      <div className="flex flex-wrap justify-center items-center gap-6">

        <img src="/payments/amex.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/applepay.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/diners.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/discover.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/gpay.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/mastercard.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/paypal.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/unionpay.png" className="h-8 opacity-80 hover:opacity-100 transition" />
        <img src="/payments/visa.png" className="h-8 opacity-80 hover:opacity-100 transition" />

      </div>

    </div>

  </div>
);
}



