import { DocumentStats } from '../types';

export function calculateDocumentStats(content: string): DocumentStats {
  if (!content || content.trim() === '') {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      lines: 0,
      readingTimeMinutes: 0,
    };
  }

  // Count words: match contiguous non-whitespace sequences
  const wordsArray = content.trim().match(/\S+/g);
  const words = wordsArray ? wordsArray.length : 0;

  const characters = content.length;
  const charactersNoSpaces = content.replace(/\s+/g, '').length;
  const lines = content.split('\n').length;

  // Average reading speed: 200 words per minute
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));

  return {
    words,
    characters,
    charactersNoSpaces,
    lines,
    readingTimeMinutes,
  };
}
