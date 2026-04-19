import { Emoji } from "./Emoji";
import { getEmojiUrl } from "@/lib";

interface TextWithEmojiProps {
  text: string;
  emojiSize?: number;
}

const EMOJI_REGEX =
  /[\u{1F1E6}-\u{1F1FF}]{2}|\p{Extended_Pictographic}(?:\u{FE0F}|\u{200D}\p{Extended_Pictographic})*/gu;

export function TextWithEmoji({ text, emojiSize = 18 }: TextWithEmojiProps) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  const regex = new RegExp(EMOJI_REGEX.source, EMOJI_REGEX.flags);

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const emojiChar = match[0];
    const url = getEmojiUrl(emojiChar);

    parts.push(
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={`${match.index}-${emojiChar}`}
        src={url}
        alt={emojiChar}
        width={emojiSize}
        height={emojiSize}
        className="inline-block align-middle mx-0.5"
        draggable={false}
        loading="lazy"
      />
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
