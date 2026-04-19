import { getEmojiUrl } from "@/lib";

interface EmojiProps {
  emoji: string;
  size?: number;
  className?: string;
}

export function Emoji({ emoji, size = 20, className = "" }: EmojiProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getEmojiUrl(emoji)}
      alt={emoji}
      width={size}
      height={size}
      className={`inline-block align-middle ${className}`}
      draggable={false}
      loading="lazy"
    />
  );
}
