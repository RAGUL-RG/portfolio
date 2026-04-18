import { useEffect, useState } from "react";

export function useTypewriter(words, typingSpeed = 85, deletingSpeed = 48, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words?.length) {
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const nextText = isDeleting
      ? currentWord.slice(0, Math.max(text.length - 1, 0))
      : currentWord.slice(0, text.length + 1);

    const timeout = window.setTimeout(
      () => {
        setText(nextText);

        if (!isDeleting && nextText === currentWord) {
          setIsDeleting(true);
        }

        if (isDeleting && nextText.length === 0) {
          setIsDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        }
      },
      !isDeleting && nextText === currentWord
        ? pause
        : isDeleting
          ? deletingSpeed
          : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, isDeleting, pause, text.length, typingSpeed, wordIndex, words]);

  return text;
}
