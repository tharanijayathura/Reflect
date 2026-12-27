import Container from './Container';

type PageHeroProps = {
  title: string;
  description: string;
  kicker?: string;
};

export default function PageHero({ title, description, kicker = 'Reflect Fashion' }: PageHeroProps) {
  return (
    <section className="ph">
      <div className="ph-glow" aria-hidden />
      <Container style={{ padding: '56px 24px 48px', position: 'relative', zIndex: 1 }}>
        <span className="ph-kicker">
          <span className="ph-dot" />
          {kicker}
        </span>
        <h1 className="ph-title">{title}</h1>
        <p className="ph-desc">{description}</p>
      </Container>

      <style>{`
        .ph {
          position: relative;
          overflow: hidden;
          background: var(--c-navy, #171526);
          color: var(--c-white, #fffdf7);
          border-bottom: 4px solid var(--hero-yellow, #ffd84d);
        }
        .ph-glow {
          position: absolute;
          top: -140px; right: -100px;
          width: 420px; height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(228, 91, 42, 0.32), transparent 70%);
          pointer-events: none;
        }
        .ph-kicker {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 14px; border-radius: 100px;
          background: rgba(255, 216, 77, 0.12);
          border: 1px solid rgba(255, 216, 77, 0.28);
          color: var(--hero-yellow, #ffd84d);
          font-family: "Helvetica Neue", Arial, sans-serif;
          font-size: 0.62rem; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 16px;
        }
        .ph-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--hero-yellow, #ffd84d);
        }
        .ph-title {
          font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
          font-size: clamp(2.1rem, 5vw, 3.6rem);
          font-weight: 900;
          letter-spacing: -0.06em;
          line-height: 0.98;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 14px;
        }
        .ph-desc {
          max-width: 600px;
          font-family: "Helvetica Neue", Arial, sans-serif;
          font-size: 0.96rem;
          color: rgba(255, 253, 247, 0.72);
          line-height: 1.65;
        }
      `}</style>
    </section>
  );
}
