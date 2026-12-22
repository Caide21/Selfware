import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Card from '@/components/CardKit/Card';
import PrimaryButton from '@/components/ui/PrimaryButton';
import GhostButton from '@/components/ui/GhostButton';
import { PORTAL_PATHS } from '@/lib/portfolio/paths';
import styles from './Portfolio.module.css';

export default function WorldPage({ pathId }) {
  const index = PORTAL_PATHS.findIndex((item) => item.id === pathId);
  const path = PORTAL_PATHS[index];
  const next = PORTAL_PATHS[(index + 1) % PORTAL_PATHS.length];
  const personal = pathId === 'about' || pathId === 'programming';
  return (
    <>
      <Head><title>{path.title} — Caide Taylor</title><meta name="description" content={path.introduction} /></Head>
      <article className={styles.world}>
        <header className={styles.worldHeader}>
          <p className={styles.eyebrow}>WORLD {path.number} / {path.subtitle}</p>
          <h1>{path.title}</h1>
          <p className={styles.worldIntro}>{path.introduction}</p>
        </header>
        <section aria-label={personal ? 'Interests and skills' : 'Skills and experience'} className={styles.skillGrid}>
          {path.skills.map(([title, copy]) => (
            <Card key={title} title={title} variant="neutral" accent={path.accent} className="h-full text-left">
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{copy}</p>
            </Card>
          ))}
        </section>
        <section className={styles.caseStudy}>
          <p className={styles.eyebrow}>{personal ? 'A PERSONAL PROJECT' : 'IN PRACTICE'}</p>
          <h2>{path.example[0]}</h2>
          <p>{path.example[1]}</p>
          <div className={styles.worldActions}>
            {personal ? <PrimaryButton href="/selfware">Discover Selfware</PrimaryButton> : <PrimaryButton href="/cv">View my CV</PrimaryButton>}
            {pathId === 'programming' && <GhostButton href="https://github.com/Caide21/Selfware">Explore the source</GhostButton>}
            {pathId === 'management' && <GhostButton href="/projects">Explore my programming work</GhostButton>}
          </div>
        </section>
        <nav aria-label="Continue exploring" className={styles.worldNext}>
          <Link href="/"><ArrowLeft size={16} /> Return to the portal room</Link>
          <Link href={next.href}>Next world: {next.title}<ArrowUpRight size={16} /></Link>
        </nav>
      </article>
    </>
  );
}
