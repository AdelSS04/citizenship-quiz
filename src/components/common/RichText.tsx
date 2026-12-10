import { createContext, useContext, useState } from 'react';
import { parseStrong } from '../../lib/text';
import styles from './common.module.css';

/** When true, the **words to remember** are masked until clicked (study sheet "Cacher les réponses"). */
export const HideAnswersContext = createContext(false);

function Answer({ text }: { text: string }) {
  const hidden = useContext(HideAnswersContext);
  const [shown, setShown] = useState(false);
  if (!hidden || shown) return <b className={styles.strong}>{text}</b>;
  return (
    <button type="button" className={styles.masked} onClick={() => setShown(true)} aria-label="Afficher la réponse">
      {text}
    </button>
  );
}

/** Renders text where **double asterisks** mark the words to remember. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseStrong(text).map((part, i) => (part.strong ? <Answer key={i} text={part.text} /> : <span key={i}>{part.text}</span>))}
    </>
  );
}
