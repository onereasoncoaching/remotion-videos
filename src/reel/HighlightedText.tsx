import { theme } from "./theme";

export type TextToken = {
  text: string;
  gold: boolean;
};

const PUNCTUATION_ONLY = /^[?!.,:;]+$/;

/** Splits "Stop **guessing** now" into tokens, marking **word** runs as gold. */
export const tokenizeHighlightedText = (source: string): TextToken[] => {
  const parts = source.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);

  const words = parts.flatMap((part) => {
    const isGold = part.startsWith("**") && part.endsWith("**");
    const clean = isGold ? part.slice(2, -2) : part;
    return clean
      .split(" ")
      .filter((word) => word.length > 0)
      .map((word) => ({ text: word, gold: isGold }));
  });

  // Glue stray punctuation (e.g. a "?" left outside **bold**) onto the
  // previous word so it doesn't render as its own, oddly-spaced token.
  return words.reduce<TextToken[]>((tokens, word) => {
    const previous = tokens[tokens.length - 1];
    if (previous && PUNCTUATION_ONLY.test(word.text)) {
      previous.text += word.text;
      return tokens;
    }
    tokens.push(word);
    return tokens;
  }, []);
};

export const HighlightedWord: React.FC<{
  token: TextToken;
  style?: React.CSSProperties;
}> = ({ token, style }) => (
  <span
    style={{
      color: token.gold ? theme.gold : theme.white,
      textShadow: token.gold ? `0 0 24px ${theme.goldDim}` : undefined,
      ...style,
    }}
  >
    {token.text}
  </span>
);
