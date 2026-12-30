export type Screen = 'menu' | 'about' | 'skills' | 'projects' | 'journey' | 'achievements' | 'contact';

export interface Project { name: string; tag: string; desc: string; tech: string[]; stars?: number; reward: string }
export const projects: Project[] = [
  { name: 'Nexora', tag: 'Flagship Mission', desc: 'Modern TypeScript platform — the most-starred build in the garage.', tech: ['TypeScript', 'Next.js'], stars: 3, reward: '$3,000' },
  { name: 'Audiora', tag: 'Audio Mission', desc: 'Audio experience app built for the love of sound.', tech: ['TypeScript', 'Web Audio'], reward: '$1,500' },
  { name: 'Arivon OS', tag: 'System Mission', desc: 'An OS-flavoured experiment — desktop ideas in the browser.', tech: ['TypeScript', 'UI Systems'], reward: '$2,000' },
  { name: 'Opsora 2.0', tag: 'Ops Mission', desc: 'Operations tooling, second generation, sharper and faster.', tech: ['TypeScript', 'DevOps'], reward: '$2,500' },
  { name: 'CloudDock', tag: 'Cloud Mission', desc: 'Self-hosted cloud dock for private files and services.', tech: ['Docker', 'Self-Hosting'], reward: '$2,000' },
  { name: 'NexaVault', tag: 'Security Mission', desc: 'A vault for secrets — security-first by design.', tech: ['Security', 'Encryption'], stars: 1, reward: '$1,000' },
];

export const skills = [
  { name: 'TypeScript / Next.js', level: 92 },
  { name: 'Cybersecurity / Kali', level: 90 },
  { name: 'React 19', level: 88 },
  { name: 'Dart / Flutter', level: 80 },
  { name: 'Self-Hosting / Docker', level: 85 },
  { name: 'Networking', level: 84 },
  { name: 'Rust + Svelte', level: 70 },
];

export const achievements = [
  { title: '97+ Repositories', desc: 'A garage full of public builds on GitHub.' },
  { title: '17 GitHub Stars', desc: 'Earned across original projects.' },
  { title: 'Private Cloud Runner', desc: 'Self-hosts services on his own Ubuntu server.' },
  { title: 'Security Researcher', desc: 'Kali Linux / NetHunter in the daily toolkit.' },
];

export const journey = [
  { year: 'Now', title: 'Cybersecurity Researcher & Web Developer', desc: 'Building modern web apps and private-cloud systems from Tamil Nadu.' },
  { year: 'Builds', title: '97+ public repositories', desc: 'TypeScript and Dart lead the garage — Nexora tops the chart with 3 stars.' },
  { year: 'Lab', title: 'Self-hosting & home automation', desc: 'OpenClaw/Nanobot on a home server, ESP32 automation experiments.' },
];
