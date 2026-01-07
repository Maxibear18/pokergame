import { Card, createDeck, shuffleDeck } from "./cards";

export type PlayerId = string;

export type Street = "preflop" | "flop" | "turn" | "river" | "showdown";

export interface PlayerState {
  id: PlayerId;
  name: string;
  chips: number;
  holeCards: Card[];
  hasFolded: boolean;
}

export interface TableState {
  players: PlayerState[];
  dealerIndex: number;
  smallBlind: number;
  bigBlind: number;
  pot: number;
  communityCards: Card[];
  deck: Card[];
  street: Street;
}

export function createInitialTable(
  players: { id: PlayerId; name: string; chips: number }[],
  smallBlind: number,
  bigBlind: number
): TableState {
  const deck = shuffleDeck(createDeck());
  const playerStates: PlayerState[] = players.map((p) => ({
    ...p,
    holeCards: [],
    hasFolded: false
  }));

  return {
    players: playerStates,
    dealerIndex: 0,
    smallBlind,
    bigBlind,
    pot: 0,
    communityCards: [],
    deck,
    street: "preflop"
  };
}

export function dealHoleCards(table: TableState): TableState {
  const tableCopy: TableState = {
    ...table,
    players: table.players.map((p) => ({ ...p, holeCards: [...p.holeCards] })),
    deck: [...table.deck]
  };

  for (let round = 0; round < 2; round++) {
    for (let i = 0; i < tableCopy.players.length; i++) {
      const card = tableCopy.deck.shift();
      if (!card) {
        throw new Error("Deck ran out of cards while dealing hole cards");
      }
      tableCopy.players[i].holeCards.push(card);
    }
  }

  return tableCopy;
}

export function dealFlop(table: TableState): TableState {
  const tableCopy: TableState = {
    ...table,
    communityCards: [...table.communityCards],
    deck: [...table.deck]
  };

  tableCopy.deck.shift();

  for (let i = 0; i < 3; i++) {
    const card = tableCopy.deck.shift();
    if (!card) {
      throw new Error("Deck ran out of cards while dealing the flop");
    }
    tableCopy.communityCards.push(card);
  }

  tableCopy.street = "flop";
  return tableCopy;
}

export function dealTurn(table: TableState): TableState {
  const tableCopy: TableState = {
    ...table,
    communityCards: [...table.communityCards],
    deck: [...table.deck]
  };

  tableCopy.deck.shift();

  const card = tableCopy.deck.shift();
  if (!card) {
    throw new Error("Deck ran out of cards while dealing the turn");
  }
  tableCopy.communityCards.push(card);
  tableCopy.street = "turn";
  return tableCopy;
}

export function dealRiver(table: TableState): TableState {
  const tableCopy: TableState = {
    ...table,
    communityCards: [...table.communityCards],
    deck: [...table.deck]
  };

  tableCopy.deck.shift();

  const card = tableCopy.deck.shift();
  if (!card) {
    throw new Error("Deck ran out of cards while dealing the river");
  }
  tableCopy.communityCards.push(card);
  tableCopy.street = "river";
  return tableCopy;
}


