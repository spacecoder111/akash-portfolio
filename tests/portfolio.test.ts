import assert from "node:assert/strict";
import { PROJECTS, JOURNAL_POSTS } from "../src/data/portfolio";
import { REAL_RESUMES, RESUME_PROJECTS_EXACT } from "../src/data/resumes";
import { SYSTEM_BLUEPRINTS } from "../src/data/blueprints";
import { retrieveContext, matchJobDescription } from "../src/lib/rag-engine";
import {
  applyMove,
  createInitialBoard,
  getGameResult,
  getLegalMoves,
  type Board,
} from "../src/components/games/chessEngine";
import { apply2048Move, has2048Moves, slideRowLeft } from "../src/components/games/Game2048";
import {
  bestTTTAiMove,
  checkTTTWinner,
  type Cell,
} from "../src/components/games/TicTacToeGame";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS: ${name}`);
}

// 1. Portfolio repository & live link integrity (Bug #1 regression test)
test("All projects link to exact GitHub repositories (no profile fallback)", () => {
  const expected: Record<string, { repo: string; live: string | null }> = {
    aura: {
      repo: "https://github.com/spacecoder111/aura-agentic-rag",
      live: "https://aura-agentic-rag-production.up.railway.app",
    },
    "auto-sre": {
      repo: "https://github.com/spacecoder111/auto-sre",
      live: null,
    },
    "twiggy-genie": {
      repo: "https://github.com/spacecoder111/twiggy-genie",
      live: "https://twiggy-genie-production-6effde9e.up.railway.app/",
    },
    jobconnect: {
      repo: "https://github.com/spacecoder111/jobconnect",
      live: "https://jobconnect-jade.vercel.app",
    },
  };

  for (const p of PROJECTS) {
    const exp = expected[p.slug];
    assert.ok(exp, `Unexpected project slug: ${p.slug}`);
    assert.equal(p.repoUrl, exp.repo, `${p.slug} repoUrl mismatch`);
    assert.equal(p.liveUrl, exp.live, `${p.slug} liveUrl mismatch`);
    assert.ok(SYSTEM_BLUEPRINTS[p.slug], `Missing blueprint for ${p.slug}`);
  }
});

// 2. Résumé variants integrity
test("All 3 résumé variants reference valid projects & exact repo URLs", () => {
  const ids = REAL_RESUMES.map((r) => r.id);
  assert.deepEqual(ids, ["ai", "sde", "backend"]);

  for (const r of REAL_RESUMES) {
    assert.ok(r.filename.endsWith(".pdf"));
    for (const slug of r.projectOrder) {
      const rp = RESUME_PROJECTS_EXACT[slug];
      assert.ok(rp, `Missing résumé project ${slug}`);
      assert.notEqual(
        rp.repoUrl,
        "https://github.com/spacecoder111",
        `${slug} résumé repo points to profile instead of repo`
      );
    }
  }
});

// 3. Journal post backlinks
test("Every journal post references a valid project slug", () => {
  const validSlugs = new Set(PROJECTS.map((p) => p.slug));
  for (const post of JOURNAL_POSTS) {
    assert.ok(validSlugs.has(post.projectSlug), `Bad projectSlug on ${post.slug}`);
  }
});

// 4. RAG retriever & Role Matcher (no arbitrary percentage scores)
test("RAG retriever ranks AURA highest for scanned PDF questions and rejects gibberish", () => {
  const hit = retrieveContext("How does AURA handle scanned PDFs with OCR?");
  assert.equal(hit.docs[0]?.id, "aura");
  assert.ok(hit.confidence >= 6);

  const miss = retrieveContext("xyzzy qwerty foobar");
  assert.equal(miss.docs.length, 0);
  assert.equal(miss.confidence, 0);
});

test("Role matcher identifies Java Backend & AI roles honestly without percentages", () => {
  const javaMatch = matchJobDescription("Looking for Java, Spring Boot, MySQL, JWT, and Docker experience plus Kubernetes.");
  assert.equal(javaMatch.recommendedResume.id, "backend");
  assert.ok(javaMatch.matchedSkills.includes("Java"));
  assert.ok(javaMatch.matchedSkills.includes("Spring Boot"));
  assert.ok(javaMatch.missingSkills.includes("Kubernetes"));
  assert.equal("score" in javaMatch, false);

  const aiMatch = matchJobDescription("Seeking Python, FastAPI, RAG, LangGraph, and MCP agent builder.");
  assert.equal(aiMatch.recommendedResume.id, "ai");
  assert.ok(aiMatch.matchedSkills.includes("RAG"));
  assert.ok(aiMatch.matchedSkills.includes("MCP"));
});

// 5. Chess engine verification
function emptyBoard(): Board {
  return Array.from({ length: 8 }, () => Array(8).fill(null));
}

test("Chess detects Fool's Mate, Scholar's Mate, stalemate, insufficient material, and promotion", () => {
  // Fool's Mate
  let b = createInitialBoard();
  b = applyMove(b, { fr: 6, fc: 5, tr: 5, tc: 5 }); // f3
  b = applyMove(b, { fr: 1, fc: 4, tr: 3, tc: 4 }); // e5
  b = applyMove(b, { fr: 6, fc: 6, tr: 4, tc: 6 }); // g4
  b = applyMove(b, { fr: 0, fc: 3, tr: 4, tc: 7 }); // Qh4#
  const fools = getGameResult(b, "w");
  assert.equal(fools.over, true);
  assert.equal(fools.reason, "checkmate");
  assert.equal(fools.winner, "b");

  // Scholar's Mate
  let s = createInitialBoard();
  s = applyMove(s, { fr: 6, fc: 4, tr: 4, tc: 4 }); // e4
  s = applyMove(s, { fr: 1, fc: 4, tr: 3, tc: 4 }); // e5
  s = applyMove(s, { fr: 7, fc: 5, tr: 4, tc: 2 }); // Bc4
  s = applyMove(s, { fr: 0, fc: 1, tr: 2, tc: 2 }); // Nc6
  s = applyMove(s, { fr: 7, fc: 3, tr: 3, tc: 7 }); // Qh5
  s = applyMove(s, { fr: 0, fc: 6, tr: 2, tc: 5 }); // Nf6
  s = applyMove(s, { fr: 3, fc: 7, tr: 1, tc: 5 }); // Qxf7#
  const scholars = getGameResult(s, "b");
  assert.equal(scholars.over, true);
  assert.equal(scholars.reason, "checkmate");
  assert.equal(scholars.winner, "w");

  // Stalemate
  const st = emptyBoard();
  st[0][0] = { c: "b", t: "k" };
  st[1][2] = { c: "w", t: "q" };
  st[2][1] = { c: "w", t: "k" };
  const stRes = getGameResult(st, "b");
  assert.equal(stRes.over, true);
  assert.equal(stRes.reason, "stalemate");

  // Insufficient material (K vs K)
  const kv = emptyBoard();
  kv[0][0] = { c: "b", t: "k" };
  kv[7][7] = { c: "w", t: "k" };
  assert.equal(getGameResult(kv, "w").reason, "insufficient");

  // Pawn promotion
  const pr = emptyBoard();
  pr[7][4] = { c: "w", t: "k" };
  pr[0][7] = { c: "b", t: "k" };
  pr[1][0] = { c: "w", t: "p" };
  const promoMove = getLegalMoves(pr, "w").find((m) => m.fr === 1 && m.fc === 0 && m.tr === 0);
  assert.ok(promoMove?.promotion);
  assert.equal(applyMove(pr, promoMove!)[0][0]?.t, "q");
});

// 6. 2048 engine verification
test("2048 double-merge guard, no-op detection, and game-over detection", () => {
  assert.deepEqual(slideRowLeft([2, 2, 2, 2]).next, [4, 4, 0, 0]);
  assert.equal(slideRowLeft([2, 2, 2, 2]).gain, 8);
  assert.deepEqual(slideRowLeft([2, 2, 4, 0]).next, [4, 4, 0, 0]);

  const stuck = [
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2],
  ];
  assert.equal(has2048Moves(stuck), false);
  assert.equal(apply2048Move(stuck, "L").changed, false);
});

// 7. Tic-Tac-Toe exhaustive Minimax verification
test("Tic-Tac-Toe Minimax AI never loses across all reachable states", () => {
  let humanWins = 0;
  function dfs(board: Cell[], turn: "X" | "O") {
    const { winner } = checkTTTWinner(board);
    if (winner === "X") {
      humanWins++;
      return;
    }
    if (winner === "O" || board.every(Boolean)) return;

    if (turn === "X") {
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = "X";
          dfs(board, "O");
          board[i] = null;
        }
      }
    } else {
      const m = bestTTTAiMove(board);
      board[m] = "O";
      dfs(board, "X");
      board[m] = null;
    }
  }
  dfs(Array(9).fill(null), "X");
  assert.equal(humanWins, 0, `Human found ${humanWins} winning paths against Minimax`);
});

console.log(`\nAll ${passed} tests passed.`);
