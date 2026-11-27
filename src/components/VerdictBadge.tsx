import React from 'react';
import styles from './VerdictBadge.module.css';

export type Verdict = 'ALLOW' | 'BLOCK' | 'REVIEW';

type VerdictBadgeProps = {
  verdict: Verdict;
  /** Optional reason code, rendered next to the verdict. */
  reason?: string;
};

const TONE_CLASS: Record<Verdict, string> = {
  ALLOW: styles.allow,
  BLOCK: styles.block,
  REVIEW: styles.review,
};

/**
 * Canonical verdict pill.
 *
 * ALLOW is green, BLOCK is red and REVIEW is amber: anything that is not
 * ALLOW is treated as blocked by the Gate, so REVIEW must never read as safe.
 */
export default function VerdictBadge({
  verdict,
  reason,
}: VerdictBadgeProps): React.ReactElement {
  return (
    <span
      className={`${styles.badge} ${TONE_CLASS[verdict]}`}
      role="status"
      aria-label={`Verdict ${verdict}${reason ? `, reason ${reason}` : ''}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.label}>{verdict}</span>
      {reason ? <span className={styles.reason}>{reason}</span> : null}
    </span>
  );
}
