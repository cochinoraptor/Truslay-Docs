import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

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
    title: 'Deterministic',
    body: 'Policies are a graph, not a prompt. The same intent and the same policy graph always produce the same verdict.',
  },
  {
    title: 'Fail-closed',
    body: 'If the decision cannot be made, the tool call does not run. There is no fail-open fallback and no "advised against".',
  },
  {
    title: 'Sovereign',
    body: 'The SDK enforces inside your runtime. Tonight it protects an agent with the network unplugged; tomorrow the Firewall anchors the evidence in your perimeter.',
  },
  {
    title: 'Auditable',
    body: 'Every decision is sealed with a signature and anchored in an append-only ledger, so what happened cannot be edited later.',
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Sovereign Trust Layer for AI Agents"
      description="Truslay is a local-first, 8-layer deterministic security pipeline for autonomous AI agents. Fail-closed, signed and auditable.">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Sovereign trust layer for AI agents</p>
          <Heading as="h1" className={styles.title}>
            Decide before the{' '}
            <span className={styles.titleAccent}>agent acts.</span>
          </Heading>
          <p className={styles.lead}>
            Truslay is not a payment gateway and not a probabilistic text
            filter. It is a local-first, 8-layer deterministic pipeline that
            blocks the tool call when the action is not allowed — and signs the
            decision so it can be proven later.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/introduction/quick-start">
              Quick start
            </Link>
            <Link className="button button--secondary button--lg" to="/docs/architecture/the-8-layers">
              The 8 layers
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="pipeline">
          <p className={styles.sectionLabel}>The pipeline</p>
          <Heading as="h2" id="pipeline" className={styles.sectionTitle}>
            Eight layers, one verdict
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
            Layers 1 to 6 run in your runtime in under a millisecond, with no
            network round trip. Layers 7 and 8 turn local decisions into
            fleet-wide, immutable evidence.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="pillars">
          <p className={styles.sectionLabel}>Why Truslay</p>
          <Heading as="h2" id="pillars" className={styles.sectionTitle}>
            Security that does not hope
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
            Your infrastructure, your evidence
          </Heading>
          <p className={styles.sectionBody}>
            Truslay deploys on-premise and air-gapped. Layers 1 to 7 stay inside
            your perimeter; the Prism dashboard is optional. Nothing about your
            agents has to leave the network you control.
          </p>
          <div className={styles.actions}>
            <Link
              className="button button--primary"
              to="/docs/security/on-premise-deployment">
              On-premise deployment
            </Link>
            <Link
              className="button button--secondary"
              to="/docs/api-reference/sdk-methods">
              SDK reference
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
