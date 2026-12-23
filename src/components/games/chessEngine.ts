export type Color = "w" | "b";
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";

export interface Piece {
  t: PieceType;
  c: Color;
}

export type Board = (Piece | null)[][];

export interface Move {
  fr: number;
  fc: number;
  tr: number;
  tc: number;
  capture?: Piece | null;
  promotion?: PieceType;
}

export interface GameResult {
  over: boolean;
  winner: Color | null;
  reason: "checkmate" | "stalemate" | "insufficient" | null;
}

export const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

export function createInitialBoard(): Board {
  const back: PieceType[] = ["r", "n", "b", "q", "k", "b", "n", "r"];
  const b: Board = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let c = 0; c < 8; c++) {
    b[0][c] = { t: back[c], c: "b" };
    b[1][c] = { t: "p", c: "b" };
    b[6][c] = { t: "p", c: "w" };
    b[7][c] = { t: back[c], c: "w" };
  }
  return b;
}

export function cloneBoard(b: Board): Board {
  return b.map((row) => row.map((p) => (p ? { ...p } : null)));
}

function inBounds(r: number, c: number) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

export function pseudoMoves(board: Board, color: Color): Move[] {
  const moves: Move[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.c !== color) continue;

      if (p.t === "p") {
        const dir = color === "w" ? -1 : 1;
        const start = color === "w" ? 6 : 1;
        const promoRow = color === "w" ? 0 : 7;

        if (inBounds(r + dir, c) && !board[r + dir][c]) {
          moves.push({
            fr: r,
            fc: c,
            tr: r + dir,
            tc: c,
            promotion: r + dir === promoRow ? "q" : undefined,
          });
          if (r === start && !board[r + 2 * dir][c]) {
            moves.push({ fr: r, fc: c, tr: r + 2 * dir, tc: c });
          }
        }
        for (const dc of [-1, 1]) {
          const nr = r + dir;
          const nc = c + dc;
          if (inBounds(nr, nc) && board[nr][nc] && board[nr][nc]!.c !== color) {
            moves.push({
              fr: r,
              fc: c,
              tr: nr,
              tc: nc,
              capture: board[nr][nc],
              promotion: nr === promoRow ? "q" : undefined,
            });
          }
        }
      } else if (p.t === "n") {
        for (const [dr, dc] of [
          [-2, -1], [-2, 1], [-1, -2], [-1, 2],
          [1, -2], [1, 2], [2, -1], [2, 1],
        ]) {
          const nr = r + dr;
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (!target || target.c !== color) {
            moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: target ?? undefined });
          }
        }
      } else if (p.t === "k") {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (!inBounds(nr, nc)) continue;
            const target = board[nr][nc];
            if (!target || target.c !== color) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: target ?? undefined });
            }
          }
        }
      } else {
        const dirs: [number, number][] = [];
        if (p.t === "b" || p.t === "q") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
        if (p.t === "r" || p.t === "q") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
        for (const [dr, dc] of dirs) {
          let nr = r + dr;
          let nc = c + dc;
          while (inBounds(nr, nc)) {
            const target = board[nr][nc];
            if (!target) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc });
            } else {
              if (target.c !== color) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: target });
              }
              break;
            }
            nr += dr;
            nc += dc;
          }
        }
      }
    }
  }
  return moves;
}

export function applyMove(board: Board, m: Move): Board {
  const nb = cloneBoard(board);
  const piece = nb[m.fr][m.fc];
  if (!piece) return nb;
  nb[m.fr][m.fc] = null;
  if (piece.t === "p" && (m.tr === 0 || m.tr === 7)) {
    nb[m.tr][m.tc] = { t: m.promotion ?? "q", c: piece.c };
  } else {
    nb[m.tr][m.tc] = piece;
  }
  return nb;
}

export function findKing(board: Board, color: Color): [number, number] | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.c === color && p.t === "k") return [r, c];
    }
  }
  return null;
}

export function isInCheck(board: Board, color: Color): boolean {
  const king = findKing(board, color);
  if (!king) return true;
  const opp: Color = color === "w" ? "b" : "w";
  return pseudoMoves(board, opp).some((m) => m.tr === king[0] && m.tc === king[1]);
}

export function getLegalMoves(board: Board, color: Color): Move[] {
  return pseudoMoves(board, color).filter((m) => !isInCheck(applyMove(board, m), color));
}

export function isInsufficientMaterial(board: Board): boolean {
  const nonKings: Piece[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.t !== "k") nonKings.push(p);
    }
  }
  if (nonKings.length === 0) return true; // K vs K
  if (nonKings.length === 1 && (nonKings[0].t === "b" || nonKings[0].t === "n")) {
    return true; // K+B vs K or K+N vs K
  }
  return false;
}

export function getGameResult(board: Board, sideToMove: Color): GameResult {
  const moves = getLegalMoves(board, sideToMove);
  const check = isInCheck(board, sideToMove);

  if (moves.length === 0) {
    if (check) {
      return {
        over: true,
        winner: sideToMove === "w" ? "b" : "w",
        reason: "checkmate",
      };
    }
    return { over: true, winner: null, reason: "stalemate" };
  }

  if (isInsufficientMaterial(board)) {
    return { over: true, winner: null, reason: "insufficient" };
  }

  return { over: false, winner: null, reason: null };
}

function evaluateBoard(board: Board): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const centerBonus = (3.5 - Math.abs(3.5 - r)) * 4 + (3.5 - Math.abs(3.5 - c)) * 4;
      const val = PIECE_VALUES[p.t] + (p.t === "k" ? 0 : centerBonus);
      score += p.c === "b" ? val : -val;
    }
  }
  return score;
}

function minimax(
  board: Board,
  depth: number,
  alpha: number,
  beta: number,
  maximizing: boolean
): number {
  const color: Color = maximizing ? "b" : "w";
  const result = getGameResult(board, color);
  if (result.over) {
    if (result.reason === "checkmate") {
      return result.winner === "b" ? 100000 + depth : -100000 - depth;
    }
    return 0;
  }
  if (depth === 0) return evaluateBoard(board);

  const moves = getLegalMoves(board, color);
  if (maximizing) {
    let best = -Infinity;
    for (const m of moves) {
      best = Math.max(best, minimax(applyMove(board, m), depth - 1, alpha, beta, false));
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const m of moves) {
      best = Math.min(best, minimax(applyMove(board, m), depth - 1, alpha, beta, true));
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function pickAiMove(board: Board, level: "easy" | "medium"): Move | null {
  const result = getGameResult(board, "b");
  if (result.over) return null;

  const moves = getLegalMoves(board, "b");
  if (moves.length === 0) return null;

  if (level === "easy") {
    const captures = moves.filter((m) => m.capture);
    const pool = captures.length > 0 && Math.random() < 0.7 ? captures : moves;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  let bestScore = -Infinity;
  let bestMoves: Move[] = [];
  for (const m of moves) {
    const score = minimax(applyMove(board, m), 1, -Infinity, Infinity, false);
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [m];
    } else if (score === bestScore) {
      bestMoves.push(m);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}
