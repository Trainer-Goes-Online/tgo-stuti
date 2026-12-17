import { Fragment, type ReactNode } from 'react';

/**
 * Copy with the client's bold phrases kept: `**like this**` renders as
 * <strong>. Lets copy live as plain strings (shared by the landing FAQ, the
 * booking page and the thank-you) while matching the copy doc's emphasis.
 */
export function rich(text: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>));
}

/** The same text with the markers removed, for places that take a plain string. */
export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '$1');
