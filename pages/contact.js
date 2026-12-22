import Head from 'next/head';
import PrimaryButton from '@/components/ui/PrimaryButton';
import GhostButton from '@/components/ui/GhostButton';
import styles from '@/components/Portfolio/Portfolio.module.css';

export default function Contact() {
  return (
    <>
      <Head><title>Contact — Caide Taylor</title></Head>
      <article className={styles.world}>
        <header className={styles.worldHeader}><p className={styles.eyebrow}>CONTINUE THE CONVERSATION</p><h1>Find me on GitHub.</h1><p className={styles.worldIntro}>Explore what I am building and follow the progress of Selfware through my public GitHub profile.</p></header>
        <div className={styles.worldActions}><PrimaryButton href="https://github.com/Caide21">Caide21 on GitHub</PrimaryButton><GhostButton href="/cv">View my CV</GhostButton></div>
      </article>
    </>
  );
}
Contact.portfolio = true;
Contact.showCorridorSpine = false;
