import Head from 'next/head';
import PrimaryButton from '@/components/ui/PrimaryButton';
import GhostButton from '@/components/ui/GhostButton';
import styles from '@/components/Portfolio/Portfolio.module.css';

export default function CV() {
  return (
    <>
      <Head><title>CV — Caide Taylor</title><meta name="description" content="Caide Taylor’s experience in hospitality, management and programming." /></Head>
      <article className={styles.world}>
        <header className={styles.cvHeader}>
          <p className={styles.eyebrow}>CURRICULUM VITAE</p>
          <h1>Caide Taylor</h1>
          <p>Hospitality · Management · Programming</p>
          <div className={styles.worldActions}><PrimaryButton type="button" onClick={() => window.print()}>Print / save as PDF</PrimaryButton><GhostButton href="/contact">Contact</GhostButton></div>
        </header>
        <section className={styles.cvSection}><h2>Profile</h2><p>A curious, practical builder with hands-on restaurant experience and a strong interest in technology. I bring people skills, operational thinking and an iterative approach to learning and problem-solving.</p></section>
        <section className={styles.cvSection}>
          <h2>Bossa Somerset West</h2>
          <p>Waitering and front-of-house management experience</p>
          <ul>
            <li>Guest service, communication, upselling and teamwork during busy restaurant services.</li>
            <li>Shift coordination, bay allocations, duty sheets and waiter performance tracking.</li>
            <li>Cash-up responsibilities, discrepancy follow-up, stock counts and supplier orders.</li>
            <li>Using structured documents and simple systems to support consistent daily operations.</li>
          </ul>
        </section>
        <section className={styles.cvSection}>
          <h2>Programming & personal projects</h2>
          <p>Selfware — an ongoing personal system for quests, notes, reflections and practical workflows.</p>
          <ul><li>React, Next.js, JavaScript and CSS interfaces.</li><li>Supabase-backed application features and GitHub-based development.</li><li>AI-assisted development, investigation and iteration.</li></ul>
          <p>Source: <a href="https://github.com/Caide21/Selfware">github.com/Caide21/Selfware</a></p>
        </section>
        <section className={styles.cvSection}><h2>Education</h2><p>Cambridge AS studies: Accounting, Mathematics, Computer Science, Afrikaans and English.</p></section>
        <section className={styles.cvSection}><h2>Interests</h2><p>AI and technology, learning systems, game-inspired interfaces and personal development.</p></section>
      </article>
    </>
  );
}
CV.portfolio = true;
CV.showCorridorSpine = false;
