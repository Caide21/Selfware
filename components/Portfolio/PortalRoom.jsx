import Head from 'next/head';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import PrimaryButton from '@/components/ui/PrimaryButton';
import OrbitSurface from '@/components/InteractionLayer/OrbitSurface';
import { DEFAULT_PORTAL, PORTAL_PATHS, PORTAL_SELECTION_KEY, PORTAL_VIEW_KEY } from '@/lib/portfolio/paths';
import { nearestPortal, portalPose, QUARTER_TURN, targetAngle, wrapIndex } from '@/lib/portfolio/orbit.mjs';
import styles from './Portfolio.module.css';

function readPreference(key) {
  try { return window.sessionStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { window.sessionStorage.setItem(key, value); } catch { /* Navigation also works without storage. */ }
}

export default function PortalRoom() {
  const router = useRouter();
  const mirrors = useRef([]);
  const angle = useRef(DEFAULT_PORTAL * QUARTER_TURN);
  const destination = useRef(angle.current);
  const animation = useRef(null);
  const entryTimer = useRef(null);
  const [selected, setSelected] = useState(DEFAULT_PORTAL);
  const [simple, setSimple] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [entering, setEntering] = useState(false);
  const [error, setError] = useState('');

  const paint = useCallback((value) => {
    mirrors.current.forEach((node, index) => {
      if (!node) return;
      const pose = portalPose(index, value);
      node.style.setProperty('--orbit-x', pose.x);
      node.style.setProperty('--orbit-z', `${pose.z}px`);
      node.style.setProperty('--orbit-rotation', `${pose.rotation}deg`);
      node.style.opacity = pose.opacity;
      node.style.visibility = pose.opacity < 0.01 ? 'hidden' : 'visible';
    });
  }, []);

  const stopAnimation = useCallback(() => {
    if (animation.current !== null) cancelAnimationFrame(animation.current);
    animation.current = null;
  }, []);

  const animateTo = useCallback((target, instant = false) => {
    stopAnimation();
    destination.current = target;
    if (instant) { angle.current = target; paint(target); return; }
    let previous;
    const tick = (time) => {
      const dt = previous === undefined ? 16 : Math.min(50, time - previous);
      previous = time;
      angle.current += (target - angle.current) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - angle.current) < 0.001) {
        angle.current = target;
        paint(target);
        animation.current = null;
        return;
      }
      paint(angle.current);
      animation.current = requestAnimationFrame(tick);
    };
    animation.current = requestAnimationFrame(tick);
  }, [paint, stopAnimation]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stored = readPreference(PORTAL_SELECTION_KEY);
    const restored = PORTAL_PATHS.findIndex((path) => path.id === stored);
    const initial = restored < 0 ? DEFAULT_PORTAL : restored;
    setSelected(initial);
    angle.current = initial * QUARTER_TURN;
    destination.current = angle.current;
    paint(angle.current);
    const preference = readPreference(PORTAL_VIEW_KEY);
    setSimple(preference === 'true' || (preference === null && media.matches));
    setReducedMotion(media.matches);
    const updateMotion = () => {
      setReducedMotion(media.matches);
      if (media.matches) { stopAnimation(); angle.current = destination.current; paint(angle.current); }
    };
    media.addEventListener('change', updateMotion);
    return () => {
      media.removeEventListener('change', updateMotion);
      stopAnimation();
      clearTimeout(entryTimer.current);
    };
  }, [paint, stopAnimation]);

  // Mirrors remount after leaving Simple view. Restore their continuous orbit.
  useEffect(() => { paint(angle.current); }, [simple, paint]);

  function selectPath(index) {
    if (entering) return;
    setSelected(index);
    savePreference(PORTAL_SELECTION_KEY, PORTAL_PATHS[index].id);
    animateTo(targetAngle(destination.current, index), reducedMotion);
  }

  function settle() {
    const index = nearestPortal(angle.current);
    setSelected(index);
    savePreference(PORTAL_SELECTION_KEY, PORTAL_PATHS[index].id);
    animateTo(Math.round(angle.current / QUARTER_TURN) * QUARTER_TURN, reducedMotion);
  }

  function cancelEntry() {
    clearTimeout(entryTimer.current);
    entryTimer.current = null;
    setEntering(false);
  }

  function enterPath() {
    if (entering) return;
    setError('');
    savePreference(PORTAL_SELECTION_KEY, PORTAL_PATHS[selected].id);
    animateTo(targetAngle(angle.current, selected), true);
    setEntering(true);
    const navigate = async () => {
      entryTimer.current = null;
      try {
        const complete = await router.push(PORTAL_PATHS[selected].href);
        if (!complete) setEntering(false);
      } catch {
        setEntering(false);
        setError('That path could not open. Please try again.');
      }
    };
    if (reducedMotion || simple) navigate();
    else entryTimer.current = setTimeout(navigate, 650);
  }

  const path = PORTAL_PATHS[selected];
  return (
    <>
      <Head>
        <title>Caide Taylor — People, systems and software</title>
        <meta name="description" content="Explore Caide Taylor’s hospitality experience, management skills, programming projects and Selfware through an interactive portal room." />
      </Head>
      <section
        className={`${styles.room} ${entering ? styles.entering : ''}`}
        data-testid="portal-room"
        data-selected={path.id}
        aria-label="Caide’s portal room"
        aria-busy={entering}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'Escape') { cancelEntry(); settle(); return; }
          if (simple || entering) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            selectPath(wrapIndex(selected + (event.key === 'ArrowRight' ? 1 : -1)));
          }
          if (event.key === 'Enter' && event.target === event.currentTarget) { event.preventDefault(); enterPath(); }
        }}
        tabIndex={0}
      >
        <header className={styles.roomHeading}>
          <div>
            <p className={styles.eyebrow}>A PERSONAL COLLECTION OF WORLDS</p>
            <h1>Choose your path.</h1>
            <p>Explore my experience, projects and the world of Selfware.</p>
          </div>
          <button
            type="button"
            className={styles.viewToggle}
            aria-pressed={simple}
            disabled={entering}
            onClick={() => { stopAnimation(); cancelEntry(); setSimple(!simple); savePreference(PORTAL_VIEW_KEY, String(!simple)); }}
          >{simple ? 'Explore in 3D' : 'Simple view'}</button>
        </header>

        {simple ? (
          <div className={styles.simpleGrid}>
            {PORTAL_PATHS.map((item) => (
              <Link key={item.id} href={item.href} className={styles.simpleCard} style={{ '--path-accent': item.accent }} onClick={() => savePreference(PORTAL_SELECTION_KEY, item.id)}>
                <span className={styles.pathNumber}>{item.number} / {item.subtitle}</span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <span className={styles.cardLink}>Explore this path <ArrowUpRight size={17} /></span>
              </Link>
            ))}
          </div>
        ) : (
          <>
            <OrbitSurface
              className={styles.stage}
              data-testid="orbit-surface"
              aria-label="Mirror carousel. Right-click and drag, swipe horizontally, or use the path buttons below."
              disabled={entering}
              onDrag={(dx, width) => {
                stopAnimation();
                angle.current -= dx * Math.PI / Math.max(width * 0.65, 220);
                destination.current = angle.current;
                paint(angle.current);
              }}
              onSettle={settle}
            >
              <div className={styles.floor} aria-hidden="true" />
              <div className={styles.scene}>
                {PORTAL_PATHS.map((item, index) => {
                  const pose = portalPose(index, DEFAULT_PORTAL * QUARTER_TURN);
                  return (
                    <div
                      key={item.id}
                      ref={(node) => { mirrors.current[index] = node; }}
                      className={styles.mirrorSlot}
                      data-active={selected === index}
                      style={{ '--path-accent': item.accent, '--orbit-x': pose.x, '--orbit-z': `${pose.z}px`, '--orbit-rotation': `${pose.rotation}deg`, opacity: pose.opacity }}
                    >
                      <button
                        type="button"
                        className={styles.mirror}
                        disabled={entering}
                        tabIndex={selected === index ? 0 : -1}
                        aria-label={selected === index ? `Enter ${item.title}` : `Select ${item.title}`}
                        onClick={() => selected === index ? enterPath() : selectPath(index)}
                      >
                        <span className={styles.mirrorGlass} aria-hidden="true"><span className={styles.innerThreshold} /><span className={styles.mirrorShine} /></span>
                        <span className={styles.mirrorNumber} aria-hidden="true">{item.number}</span>
                      </button>
                      <span className={styles.mirrorCaption} aria-hidden="true">{item.title}<small>{item.subtitle}</small></span>
                    </div>
                  );
                })}
              </div>
            </OrbitSurface>

            <div className={styles.selection}>
              <p className={styles.eyebrow}>{path.number} / {path.subtitle}</p>
              <h2 aria-live="polite" aria-atomic="true">{path.title}</h2>
              <p>{path.summary}</p>
              <div className={styles.entryControls}>
                <button type="button" className={styles.arrow} aria-label="Previous path" disabled={entering} onClick={() => selectPath(wrapIndex(selected - 1))}><ArrowLeft size={18} /></button>
                <PrimaryButton type="button" disabled={entering} onClick={enterPath} className={styles.enterButton}>{entering ? 'Entering…' : `Enter ${path.title}`}<ArrowUpRight size={16} aria-hidden="true" /></PrimaryButton>
                <button type="button" className={styles.arrow} aria-label="Next path" disabled={entering} onClick={() => selectPath(wrapIndex(selected + 1))}><ArrowRight size={18} /></button>
              </div>
            </div>
            <nav className={styles.pathNav} aria-label="Choose a path">
              {PORTAL_PATHS.map((item, index) => (
                <button key={item.id} type="button" aria-pressed={selected === index} disabled={entering} onClick={() => selectPath(index)}><span>{item.number}</span>{item.title}</button>
              ))}
            </nav>
            <p className={styles.controlsHint}><MoveHorizontal size={15} aria-hidden="true" /><span>Right-click + drag or swipe to rotate <span className={styles.desktopHint}>· Arrow keys to choose · Enter to explore</span></span></p>
          </>
        )}
        {error && <p className={styles.error} role="alert">{error}</p>}
      </section>
    </>
  );
}

PortalRoom.showCorridorSpine = false;
PortalRoom.portfolio = true;
PortalRoom.immersive = true;
