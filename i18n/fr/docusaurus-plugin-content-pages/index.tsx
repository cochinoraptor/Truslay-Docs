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
    title: 'Déterministe',
    body: 'Les politiques sont un graphe, pas un prompt. La même intention et le même graphe de politiques produisent toujours le même verdict.',
  },
  {
    title: 'Fail-closed',
    body: "Si la décision ne peut pas être prise, l'appel d'outil n'a pas lieu. Aucun repli fail-open, aucun « déconseillé ».",
  },
  {
    title: 'Souverain',
    body: "Le SDK applique les politiques dans votre runtime. Il protège aujourd'hui un agent réseau débranché ; demain, le Firewall ancre la preuve dans votre périmètre.",
  },
  {
    title: 'Auditable',
    body: "Chaque décision est scellée par une signature et ancrée dans un registre append-only : ce qui s'est passé ne peut plus être modifié.",
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Couche de confiance souveraine pour agents IA"
      description="Truslay est un pipeline de sécurité déterministe local-first à 8 couches pour les agents IA autonomes. Fail-closed, signé et auditable.">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Couche de confiance souveraine pour agents IA</p>
          <Heading as="h1" className={styles.title}>
            Décidez avant que l'{' '}
            <span className={styles.titleAccent}>agent n'agisse.</span>
          </Heading>
          <p className={styles.lead}>
            Truslay n'est pas une passerelle de paiement ni un filtre de texte
            probabiliste. C'est un pipeline déterministe local-first à 8 couches qui
            bloque l'appel d'outil lorsque l'action n'est pas autorisée — et signe
            la décision pour qu'elle puisse être prouvée ensuite.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/fr/docs/introduction/quick-start">
              Démarrage rapide
            </Link>
            <Link className="button button--secondary button--lg" to="/fr/docs/architecture/the-8-layers">
              Les 8 couches
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="pipeline">
          <p className={styles.sectionLabel}>Le pipeline</p>
          <Heading as="h2" id="pipeline" className={styles.sectionTitle}>
            Huit couches, un verdict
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
            Les couches 1 à 6 s'exécutent dans votre runtime en moins d'une
            milliseconde, sans aller-retour réseau. Les couches 7 et 8 transforment
            les décisions locales en preuves immuables pour toute la flotte.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="pillars">
          <p className={styles.sectionLabel}>Pourquoi Truslay</p>
          <Heading as="h2" id="pillars" className={styles.sectionTitle}>
            Une sécurité qui ne compte pas sur la chance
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
            Votre infrastructure, vos preuves
          </Heading>
          <p className={styles.sectionBody}>
            Truslay se déploie sur site et en air-gapped. Les couches 1 à 7 restent
            dans votre périmètre ; le tableau de bord Prism est optionnel. Rien de
            vos agents ne doit quitter le réseau que vous contrôlez.
          </p>
          <div className={styles.actions}>
            <Link
              className="button button--primary"
              to="/fr/docs/security/on-premise-deployment">
              Déploiement sur site
            </Link>
            <Link
              className="button button--secondary"
              to="/fr/docs/api-reference/sdk-methods">
              Référence du SDK
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
