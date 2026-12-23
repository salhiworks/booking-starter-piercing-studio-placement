import { Emphasis } from './Emphasis';

/**
 * A heading's text in this design: *asterisks* slant, and a full stop at the end is the violet dot the piercer
 * draws before anything else happens. Text only; the heading element itself stays with the section.
 */
export function Title({ text }: { text: string }) {
  const dotted = text.trimEnd().endsWith('.');
  if (!dotted) return <Emphasis text={text} />;
  // Keep the last word and its dot on one line.
  return (
    <>
      <Emphasis text={text.trimEnd().slice(0, -1)} />
      <span className="stop">.</span>
    </>
  );
}
