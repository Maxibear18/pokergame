import { Card, Rank } from "./cards";
//helps keep track of the hands and compares if that is the type of hand you have

type HandCategory =
  | "high_card"
  | "pair"
  | "two_pair"
  | "three_of_a_kind"
  | "straight"
  | "flush"
  | "full_house"
  | "four_of_a_kind"
  | "straight_flush"
  | "royal_flush";

export interface EvaluatedHand {
  category: HandCategory;
  ranks: number[];
}

function rankValue(rank: Rank): number {
  if (rank === "T") return 10;
  if (rank === "J") return 11;
  if (rank === "Q") return 12;
  if (rank === "K") return 13;
  if (rank === "A") return 14;
  return parseInt(rank, 10);
}

function sortDesc(values: number[]): number[] {
  return [...values].sort((a, b) => b - a);
}

function straightHigh(values: number[]): number | null {
  const uniq = Array.from(new Set(values)).sort((a, b) => a - b);
  if (uniq.includes(14)) {
    uniq.unshift(1);
  }
  let run = 1;
  let bestHigh: number | null = null;
  for (let i = 1; i < uniq.length; i++) {
    if (uniq[i] === uniq[i - 1] + 1) {
      run++;
      if (run >= 5) {
        bestHigh = uniq[i];
      }
    } else {
      run = 1;
    }
  }
  return bestHigh;
}

function evaluate5(cards: Card[]): EvaluatedHand {
  const ranks = cards.map((c) => rankValue(c.rank));
  const byRank = new Map<number, number>();
  for (const r of ranks) {
    byRank.set(r, (byRank.get(r) || 0) + 1);
  }
  const rankCounts = Array.from(byRank.entries()).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return b[0] - a[0];
  });

  const bySuit = new Map<string, number>();
  for (const c of cards) {
    bySuit.set(c.suit, (bySuit.get(c.suit) || 0) + 1);
  }
  let flushSuit: string | null = null;
  for (const [s, count] of bySuit) {
    if (count >= 5) {
      flushSuit = s;
    }
  }

  let flushCards: Card[] = [];
  if (flushSuit) {
    flushCards = cards.filter((c) => c.suit === flushSuit);
  }

  let straightFlushHigh: number | null = null;
  if (flushCards.length >= 5) {
    const sfHigh = straightHigh(flushCards.map((c) => rankValue(c.rank)));
    if (sfHigh) {
      straightFlushHigh = sfHigh;
    }
  }

  if (straightFlushHigh) {
    const vals = flushCards.map((c) => rankValue(c.rank));
    const hasTen = vals.includes(10);
    if (straightFlushHigh === 14 && hasTen) {
      return {
        category: "royal_flush",
        ranks: [14]
      };
    }
    return {
      category: "straight_flush",
      ranks: [straightFlushHigh]
    };
  }

  if (rankCounts[0][1] === 4) {
    const fourRank = rankCounts[0][0];
    const kicker = sortDesc(ranks.filter((v) => v !== fourRank))[0];
    return {
      category: "four_of_a_kind",
      ranks: [fourRank, kicker]
    };
  }

  if (rankCounts[0][1] === 3 && rankCounts[1] && rankCounts[1][1] >= 2) {
    const threeRank = rankCounts[0][0];
    const pairRank = rankCounts[1][0];
    return {
      category: "full_house",
      ranks: [threeRank, pairRank]
    };
  }

  if (flushCards.length >= 5) {
    const flushRanks = sortDesc(flushCards.map((c) => rankValue(c.rank))).slice(
      0,
      5
    );
    return {
      category: "flush",
      ranks: flushRanks
    };
  }

  const straightHighCard = straightHigh(ranks);
  if (straightHighCard) {
    return {
      category: "straight",
      ranks: [straightHighCard]
    };
  }

  if (rankCounts[0][1] === 3) {
    const threeRank = rankCounts[0][0];
    const kickers = sortDesc(
      ranks.filter((v) => v !== threeRank)
    ).slice(0, 2);
    return {
      category: "three_of_a_kind",
      ranks: [threeRank, ...kickers]
    };
  }

  if (rankCounts[0][1] === 2 && rankCounts[1] && rankCounts[1][1] === 2) {
    const highPair = Math.max(rankCounts[0][0], rankCounts[1][0]);
    const lowPair = Math.min(rankCounts[0][0], rankCounts[1][0]);
    const kicker = sortDesc(
      ranks.filter((v) => v !== highPair && v !== lowPair)
    )[0];
    return {
      category: "two_pair",
      ranks: [highPair, lowPair, kicker]
    };
  }

  if (rankCounts[0][1] === 2) {
    const pairRank = rankCounts[0][0];
    const kickers = sortDesc(
      ranks.filter((v) => v !== pairRank)
    ).slice(0, 3);
    return {
      category: "pair",
      ranks: [pairRank, ...kickers]
    };
  }

  return {
    category: "high_card",
    ranks: sortDesc(ranks).slice(0, 5)
  };
}

function compareEvaluated(a: EvaluatedHand, b: EvaluatedHand): number {
  const order: HandCategory[] = [
    "high_card",
    "pair",
    "two_pair",
    "three_of_a_kind",
    "straight",
    "flush",
    "full_house",
    "four_of_a_kind",
    "straight_flush",
    "royal_flush"
  ];
  const va = order.indexOf(a.category);
  const vb = order.indexOf(b.category);
  if (va !== vb) {
    return va - vb;
  }
  const len = Math.max(a.ranks.length, b.ranks.length);
  for (let i = 0; i < len; i++) {
    const ra = a.ranks[i] || 0;
    const rb = b.ranks[i] || 0;
    if (ra !== rb) {
      return ra - rb;
    }
  }
  return 0;
}

export function bestHandFrom7(cards: Card[]): EvaluatedHand {
  if (cards.length !== 7) {
    throw new Error("bestHandFrom7 requires exactly 7 cards");
  }
  let best: EvaluatedHand | null = null;
  for (let i = 0; i < 7; i++) {
    for (let j = i + 1; j < 7; j++) {
      const five: Card[] = [];
      for (let k = 0; k < 7; k++) {
        if (k !== i && k !== j) {
          five.push(cards[k]);
        }
      }
      const eval5 = evaluate5(five);
      if (!best || compareEvaluated(best, eval5) < 0) {
        best = eval5;
      }
    }
  }
  if (!best) {
    throw new Error("could not evaluate hand");
  }
  return best;
}



