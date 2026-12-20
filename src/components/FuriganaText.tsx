import React from 'react';
import { parseFurigana } from '../utils/furigana';

interface FuriganaTextProps {
  text: string;
  showFurigana: boolean;
  className?: string;
}

export const FuriganaText: React.FC<FuriganaTextProps> = ({
  text,
  showFurigana,
  className = '',
}) => {
  const segments = parseFurigana(text);

  return (
    <span className={className}>
      {segments.map((seg, i) =>
        seg.ruby ? (
          <ruby key={i}>
            {seg.text}
            {showFurigana ? <rt>{seg.ruby}</rt> : null}
          </ruby>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
};
