// cardFiles.ts
//imports the card and rank interfaces from cards.ts
import { Card, Rank, Suit } from "./cards";

//finds rank
function parseRank(part: string): Rank | null {
  if (["2", "3", "4", "5", "6", "7", "8", "9"].includes(part)) {
    return part as Rank;
  }
  if (part === "10") {
    return "T";
  }
  if (part === "jack") {
    return "J";
  }
  if (part === "queen") {
    return "Q";
  }
  if (part === "king") {
    return "K";
  }
  if (part === "ace") {
    return "A";
  }
  return null;
}

//finds suit
function parseSuit(part: string): Suit | null {
  if (part === "clubs") {
    return "clubs";
  }
  if (part === "diamonds") {
    return "diamonds";
  }
  if (part === "hearts" || part === "heart") {
    return "hearts";
  }
  if (part === "spades") {
    return "spades";
  }
  return null;
}

//finds card from file name
export function cardFromFileName(fileName: string): Card | null {
  const lower = fileName.toLowerCase();
  if (lower === "card_back.jpg" || lower.startsWith("joker")) {
    return null;
  }
  const withoutExt = lower.endsWith(".jpg")
    ? lower.slice(0, -4)
    : lower;
  const parts = withoutExt.split("_");
  if (parts.length !== 2) {
    return null;
  }
  const rank = parseRank(parts[0]);
  const suit = parseSuit(parts[1]);
  if (!rank || !suit) {
    return null;
  }
  return { rank, suit };
}


