/**
 * Editorial two-tone headline: a strong lead phrase followed by a muted tail.
 * The text itself is never altered — it is only split for styling.
 * Splits at the first natural break (. , : —) when it lands in the middle band
 * of the string, otherwise at ~55% of the words.
 */
export function splitTwoTone(text) {
  const str = String(text);
  const words = str.split(" ");
  if (words.length < 4) return [str, ""];
  const m = str.match(/^(.{12,}?[.,:;—–?])\s+(.+)$/);
  if (m && m[1].length / str.length > 0.25 && m[1].length / str.length < 0.75) return [m[1], m[2]];
  const cut = Math.ceil(words.length * 0.55);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export default function TwoTone({ text, className = "" }) {
  const [lead, tail] = splitTwoTone(text);
  return (
    <span className={className}>
      {lead}
      {tail && <> <span className="tt-muted">{tail}</span></>}
    </span>
  );
}
