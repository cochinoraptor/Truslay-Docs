import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from '@site/src/pages/index.module.css';

const LAYERS = [
  'Signal',
  'Lattice',
  'Shield',
  'Gate',
  'Seal',
  'Ledger',
  'Anchor',
  'Prism',
];

const PILLARS = [
  {
    title: 'Determinista',
    body: 'Las políticas son un grafo, no un prompt. La misma intención y el mismo grafo de políticas producen siempre el mismo veredicto.',
  },
  {
    title: 'Fail-closed',
    body: 'Si no se puede tomar la decisión, la llamada a la herramienta no se ejecuta. No hay fallback fail-open ni «desaconsejado».',
  },
  {
    title: 'Soberano',
    body: 'El SDK aplica las políticas dentro de tu runtime. Hoy protege a un agente con la red desconectada; mañana el Firewall ancla la evidencia en tu perímetro.',
  },
  {
    title: 'Auditable',
    body: 'Cada decisión se sella con una firma y se ancla en un libro append-only, así que lo que ocurrió no puede editarse después.',
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Capa de confianza soberana para agentes de IA"
      description="Truslay es un pipeline de seguridad determinista local-first de 8 capas para agentes de IA autónomos. Fail-closed, firmado y auditable.">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Capa de confianza soberana para agentes de IA</p>
          <Heading as="h1" className={styles.title}>
            Decide antes de que el{' '}
            <span className={styles.titleAccent}>agente actúe.</span>
          </Heading>
          <p className={styles.lead}>
            Truslay no es una pasarela de pagos ni un filtro de texto
            probabilístico. Es un pipeline determinista local-first de 8 capas que
            bloquea la llamada a la herramienta cuando la acción no está permitida
            —y firma la decisión para que pueda demostrarse después.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/es/docs/introduction/quick-start">
              Inicio rápido
            </Link>
            <Link className="button button--secondary button--lg" to="/es/docs/architecture/the-8-layers">
              Las 8 capas
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="pipeline">
          <p className={styles.sectionLabel}>El pipeline</p>
          <Heading as="h2" id="pipeline" className={styles.sectionTitle}>
            Ocho capas, un veredicto
          </Heading>
          <ol className={styles.pipeline}>
            {LAYERS.map((layer, index) => (
              <li key={layer} className={styles.layer}>
                <span className={styles.layerIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.layerName}>{layer}</span>
              </li>
            ))}
          </ol>
          <p className={styles.sectionBody}>
            Las capas 1 a 6 se ejecutan en tu runtime en menos de un milisegundo,
            sin viaje de red. Las capas 7 y 8 convierten las decisiones locales en
            evidencia inmutable para toda la flota.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="pillars">
          <p className={styles.sectionLabel}>Por qué Truslay</p>
          <Heading as="h2" id="pillars" className={styles.sectionTitle}>
            Seguridad que no confía en la suerte
          </Heading>
          <div className={styles.grid}>
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className={styles.card}>
                <Heading as="h3" className={styles.cardTitle}>
                  {pillar.title}
                </Heading>
                <p className={styles.cardBody}>{pillar.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.callout} aria-labelledby="on-premise">
          <Heading as="h2" id="on-premise" className={styles.sectionTitle}>
            Tu infraestructura, tu evidencia
          </Heading>
          <p className={styles.sectionBody}>
            Truslay se despliega on-premise y air-gapped. Las capas 1 a 7 se quedan
            dentro de tu perímetro; el panel Prism es opcional. Nada de tus agentes
            tiene que salir de la red que controlas.
          </p>
          <div className={styles.actions}>
            <Link
              className="button button--primary"
              to="/es/docs/security/on-premise-deployment">
              Despliegue on-premise
            </Link>
            <Link
              className="button button--secondary"
              to="/es/docs/api-reference/sdk-methods">
              Referencia del SDK
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
