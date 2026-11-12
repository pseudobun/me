import type { StaticImageData } from 'next/image';
import chilitrack from '@/project-screenshots/chilitrack.png';
import coworkmaribor from '@/project-screenshots/cwmb-booking.png';
import eductxv1 from '@/project-screenshots/eductxv1.png';
import eductxv2 from '@/project-screenshots/eductxv2.png';
import endorsedotfun from '@/project-screenshots/endorsedotfun.png';
import hop from '@/project-screenshots/hop.png';
import lutraId from '@/project-screenshots/lutra-id.png';
import lutradashboard from '@/project-screenshots/lutradashboard.png';
import masca from '@/project-screenshots/masca.png';
import moodleEductx from '@/project-screenshots/moodle-eductx.png';
import paw from '@/project-screenshots/paw.png';
import pikvmarr from '@/project-screenshots/pikvmarr.png';
import polycat from '@/project-screenshots/polycat.png';
import repnet from '@/project-screenshots/repnet.png';
import solo from '@/project-screenshots/solo.png';
import swaylend from '@/project-screenshots/swaylend.png';
import tip from '@/project-screenshots/tip.png';
import tossinger from '@/project-screenshots/tossinger.png';

export interface Personal {
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  linkedin: string;
  telegram: string;
  farcaster: string;
  github: string;
  twitter: string;
  company: string;
  companyUrl: string;
  company2: string;
  company2Url: string;
  keybase: string;
  hey: string;
  position: string;
  universityUrl: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  org: string;
  orgUrl: string;
  tags: string[];
  image?: StaticImageData;
  highlight?: boolean;
  website?: string;
  github?: string;
  githubRepo?: string;
  appStore?: string;
}

// Projects surfaced on the homepage and in llms.txt. Ordered by how well they
// represent the work, not chronologically.
export const FEATURED_PROJECT_IDS = ['lutra-id', 'masca', 'swaylend', 'eductx-v2'] as const;

export const PERSONAL: Personal = {
  name: 'Urban',
  lastName: 'Vidovič',
  fullName: 'Urban Vidovič',
  email: 'urban@bunnys.cloud',
  linkedin: 'https://www.linkedin.com/in/urbanvidovic',
  telegram: 'https://t.me/pseudobun',
  farcaster: 'https://farcaster.xyz/pseudobun.eth',
  github: 'https://github.com/pseudobun',
  twitter: 'https://twitter.com/pseudourban',
  company: 'Blockchain Lab:UM',
  companyUrl: 'https://blockchain-lab.um.si/?lang=en',
  company2: 'Lutra Labs',
  company2Url: 'https://lutralabs.io',
  keybase: 'https://keybase.io/pseudobun',
  hey: 'https://hey.xyz/u/pseudobun',
  position: 'Research & Development Engineer',
  universityUrl: 'https://feri.um.si/en/',
};

export const PROJECTS: Project[] = [
  {
    id: 'lutra-id',
    title: 'LutraID',
    description:
      'LutraID is a compliant platform for issuing and verifying digital documents. It brings together issuer and verifier workflows, wallet-facing credential issuance, and standards-based verification flows for modern digital identity systems.',
    githubRepo: 'lutralabs/lutra-doc',
    website: 'https://id.lutralabs.io',
    image: lutraId,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['Digital identity', 'OID4VCI', 'Verification', 'mDoc'],
  },
  {
    id: 'hop',
    title: 'hop',
    description:
      'A tiny native macOS launcher in pure Swift and AppKit: ~3 MB binary, ~40 MB RAM, no idle CPU. App search with frecency ranking, inline answers for math, units, currencies, time zones and dates, clipboard history, snippets, Spotlight-backed file search, Markdown notes over an Obsidian vault, KeePassXC, WireGuard toggles and drag-and-drop shelves, plus a CLI so scripts and agents can drive it.',
    github: 'https://github.com/pseudobun/hop',
    githubRepo: 'pseudobun/hop',
    image: hop,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['macOS', 'Swift', 'AppKit', 'Launcher', 'CLI'],
  },
  {
    id: 'paw',
    title: 'paw',
    description:
      'A tiling window manager for macOS with stacks you can see. bsp, columns, master and stack layouts, virtual workspaces that replace Spaces, per-display presets, key bindings and a status bar in one native Swift app, with no yabai, skhd or SIP changes. Stack indicators show every window in a stack, and a CLI exposes workspaces and windows as JSON for scripts and agents.',
    github: 'https://github.com/pseudobun/paw',
    githubRepo: 'pseudobun/paw',
    image: paw,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['macOS', 'Swift', 'Window manager', 'Tiling', 'CLI'],
  },
  {
    id: 'tip',
    title: 'tip',
    description:
      'A fast, native menu bar for macOS built from rounded islands: paw workspaces, now playing, network, CPU, battery, markets and a clock along the top of every display. Event-driven pure Swift and AppKit, with no polling scripts, Lua or helper binaries, plus themes, a plugin SDK and a CLI to query and drive the bar. Third sibling of paw and hop.',
    github: 'https://github.com/pseudobun/tip',
    githubRepo: 'pseudobun/tip',
    image: tip,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['macOS', 'Swift', 'AppKit', 'Menu bar', 'CLI'],
  },
  {
    id: 'polycat',
    title: 'polycat',
    description:
      'A private trading bot monorepo. Started as Polyarb — a Polymarket weather bot with a realtime dashboard for markets, orders, balances, and weather overlays — then pivoted into polycat: a cross-platform Kalshi ↔ Polymarket arbitrage bot targeting 15-minute BTC/ETH crypto markets, with a Rust arb runtime, Next.js dashboard, and TUI for positions, orders, and live activity.',
    image: polycat,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['Kalshi', 'Polymarket', 'Rust', 'Arbitrage', 'Next.js', 'Trading bot'],
  },
  {
    id: 'pikvmarr',
    title: 'pikvmarr',
    description:
      'A native iOS app for controlling PiKVM devices over the local network. It stores server configs, trusts self-signed certificates on first use (TOFU), and exposes ATX power control — power on, force off, hard reset — with live power-state polling and session-cookie auth, including 2FA.',
    image: pikvmarr,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['iOS', 'Native app', 'PiKVM', 'Swift'],
  },
  {
    id: 'tossinger',
    title: 'Tossinger',
    description:
      "Tossinger is a native iOS and macOS app that lets you quickly 'toss' content from anywhere - tweets, web pages, articles, links - into your personal collection to revisit and organize later on your preferred device.",
    appStore: 'https://apps.apple.com/si/app/tossinger/id6754607504',
    github: 'https://github.com/pseudobun/tossinger',
    githubRepo: 'pseudobun/tossinger',
    image: tossinger,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['iOS', 'macOS', 'Native app'],
  },
  {
    id: 'replicant-network',
    title: 'Replicant Network',
    description: 'A decentralized platform for AI model crowdfunding, development, and deployment.',
    website: 'https://rplcnt.io',
    github: 'https://github.com/lutralabs/replicant-network-monorepo',
    githubRepo: 'lutralabs/replicant-network-monorepo',
    image: repnet,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['AI', 'Decentralized', 'Crowdfunding'],
  },
  {
    id: 'swaylend',
    title: 'Swaylend',
    description:
      'The first and leading lending protocol on Fuel Network. Utilizing FuelVM, written in Sway. Earn as you supply the base asset or supply collateral and borrow the base asset yourself.',
    website: 'https://swaylend.com',
    github: 'https://github.com/swaylend/swaylend-monorepo',
    githubRepo: 'swaylend/swaylend-monorepo',
    image: swaylend,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['DeFi', 'FuelVM', 'Sway'],
  },
  {
    id: 'lutra-dashboard',
    title: 'Lutra Labs Internal Dashboard',
    description:
      'Lutra Labs dashboard for managing attendances, events, and more. Why use existing solutions when you can build your own?',
    image: lutradashboard,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['Internal tooling', 'Operations', 'Productivity'],
  },
  {
    id: 'chilitrack',
    title: 'ChiliTrack',
    description:
      "A chili plant growth monitoring app that captures images on a schedule, analyzes them with AI, and presents a timeline view of the plant's development. Features live streaming, daily AI-generated growth commentary, and weekly comparative analysis.",
    image: chilitrack,
    highlight: false,
    org: 'Personal',
    orgUrl: 'https://pseudobun.dev',
    tags: ['AI', 'IoT', 'Next.js', 'Python'],
  },
  {
    id: 'cowork-maribor',
    title: 'Cowork Maribor Booking System',
    description: 'Book a desk at Cowork Maribor. Custom product for a local coworking space.',
    website: 'https://booking.coworkmaribor.com',
    image: coworkmaribor,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['Booking', 'Local business', 'Custom software'],
  },
  {
    id: 'endorse-fun',
    title: 'endorse.fun',
    description:
      "Endorse your favorite creators, builders, hackers and various other types of Web3 participants onchain. Whether they're known via ENS, Farcaster, or Lens, show your appreciation and help build a stronger community.",
    website: 'https://endorse.fun',
    github: 'https://github.com/lutralabs/ees',
    githubRepo: 'lutralabs/ees',
    image: endorsedotfun,
    highlight: false,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['Social', 'Onchain', 'Creator economy'],
  },
  {
    id: 'masca',
    title: 'Masca',
    description:
      'A MetaMask snap, bringing decentralized identity capabilities to the MetaMask wallet. Manage your DIDs and VCs, choose where to store received credentials, and share customized VPs.',
    website: 'https://masca.io',
    github: 'https://github.com/blockchain-lab-um/masca',
    githubRepo: 'blockchain-lab-um/masca',
    image: masca,
    org: 'Lutra Labs',
    orgUrl: 'https://lutralabs.io',
    tags: ['Decentralized identity', 'MetaMask Snap', 'Verifiable credentials'],
  },
  {
    id: 'eductx-v2',
    title: 'EduCTX V2',
    description:
      'Issue and receive educational Verifiable Credentials conforming to the latest W3C decentralized identity standards, and store them in Masca.',
    website: 'https://platform2.eductx.org',
    githubRepo: 'blockchain-lab-um/issuer-platform-EduCTX',
    image: eductxv2,
    org: 'Blockchain Lab:UM',
    orgUrl: 'https://blockchain-lab.um.si/?lang=en',
    tags: ['Education', 'W3C VC', 'Decentralized identity'],
  },
  {
    id: 'eductx-v1',
    title: 'EduCTX V1',
    description:
      'Issue and receive on-chain verifiable educational microcertificates on consortium EduCTX EVM network. Your certificates are verifiable, encrypted, and stored on-chain.',
    website: 'https://platform2.eductx.org',
    github: 'https://github.com/blockchain-lab-um/issuer',
    githubRepo: 'blockchain-lab-um/issuer',
    image: eductxv1,
    org: 'Blockchain Lab:UM',
    orgUrl: 'https://blockchain-lab.um.si/?lang=en',
    tags: ['Education', 'Onchain credentials', 'EVM'],
  },
  {
    id: 'eductx-moodle',
    title: 'EduCTX plugin for Moodle',
    description:
      "Utilize EduCTX's (EduCTXv1 and EduCTXv2) decentralized identity capabilities in Moodle.",
    github: 'https://github.com/blockchain-lab-um/moodle-eductx-plugin',
    githubRepo: 'blockchain-lab-um/moodle-eductx-plugin',
    image: moodleEductx,
    org: 'Blockchain Lab:UM',
    orgUrl: 'https://blockchain-lab.um.si/?lang=en',
    tags: ['Moodle', 'Education', 'Plugin'],
  },
  {
    id: 'university-projects',
    title: 'University projects',
    description:
      "Projects I've worked on while I studied at the Faculty of Electrical Engineering and Computer Science at the University of Maribor.",
    org: 'University of Maribor',
    orgUrl: 'https://www.um.si/en',
    image: solo,
    github: 'https://github.com/pseudobun/solo-projects',
    githubRepo: 'pseudobun/solo-projects',
    tags: ['Research', 'University', 'Software engineering'],
  },
];
