"use client";

import { useEffect, useState } from "react";
import Navbar from "@/helping_components/NavBar";

type GameId =
  | "tic-tac-toe"
  | "memory"
  | "snake"
  | "reaction"
  | "guess"
  | "rps";

const GAMES: {
  id: GameId;
  title: string;
  description: string;
  icon: string;
  tag: string;
}[] = [
  {
    id: "tic-tac-toe",
    title: "Tic-Tac-Toe",
    description: "Classic 3×3 strategy game. Play X vs O locally.",
    icon: "✕○",
    tag: "2 Players",
  },
  {
    id: "memory",
    title: "Memory Match",
    description: "Flip cards and find all matching pairs in fewest moves.",
    icon: "🃏",
    tag: "Puzzle",
  },
  {
    id: "snake",
    title: "Snake",
    description: "Eat the dots to grow longer. Use arrow keys or WASD.",
    icon: "🐍",
    tag: "Arcade",
  },
  {
    id: "reaction",
    title: "Reaction Test",
    description: "Wait for green, then click as fast as you can.",
    icon: "⚡",
    tag: "Speed",
  },
  {
    id: "guess",
    title: "Number Guess",
    description: "Guess the secret number between 1 and 100.",
    icon: "🔢",
    tag: "Logic",
  },
  {
    id: "rps",
    title: "Rock Paper Scissors",
    description: "Challenge the computer in the timeless showdown.",
    icon: "✊",
    tag: "Classic",
  },
];

// ==========================================
// 1. Tic-Tac-Toe
// ==========================================
function TicTacToeGame() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let winner: string | null = null;
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
      break;
    }
  }
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (idx: number) => {
    if (board[idx] || winner) return;
    const next = [...board];
    next[idx] = isXNext ? "X" : "O";
    setBoard(next);
    setIsXNext(!isXNext);
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="flex flex-col items-center">
      <p className="mb-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {winner
          ? `Winner: ${winner}!`
          : isDraw
            ? "It's a draw!"
            : `Next turn: ${isXNext ? "X" : "O"}`}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {board.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleClick(idx)}
            className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-2xl font-bold text-zinc-900 transition-colors hover:bg-gray-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
          >
            {cell}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={reset}
        className="mt-6 cursor-pointer rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Restart
      </button>
    </div>
  );
}

// ==========================================
// 2. Memory Match
// ==========================================
const SYMBOLS = ["🚀", "🎯", "🔥", "💎", "🌙", "🎧"];

function MemoryGame() {
  const createDeck = () =>
    [...SYMBOLS, ...SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, id) => ({ id, symbol, flipped: false, matched: false }));

  const [cards, setCards] = useState(createDeck);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = (index: number) => {
    if (
      selected.length === 2 ||
      cards[index].flipped ||
      cards[index].matched
    ) {
      return;
    }

    const updated = [...cards];
    updated[index].flipped = true;
    const nextSelected = [...selected, index];
    setCards(updated);
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextSelected;
      if (updated[first].symbol === updated[second].symbol) {
        updated[first].matched = true;
        updated[second].matched = true;
        setCards([...updated]);
        setSelected([]);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === first || i === second ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
        }, 700);
      }
    }
  };

  const reset = () => {
    setCards(createDeck());
    setSelected([]);
    setMoves(0);
  };

  const won = cards.every((c) => c.matched);

  return (
    <div className="flex flex-col items-center">
      <p className="mb-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {won ? `You matched all pairs in ${moves} moves!` : `Moves: ${moves}`}
      </p>
      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleFlip(idx)}
            className={`flex h-16 w-16 cursor-pointer items-center justify-center rounded-xl border text-2xl transition-all ${
              card.flipped || card.matched
                ? "border-zinc-900 bg-white dark:border-zinc-400 dark:bg-zinc-800"
                : "border-gray-200 bg-zinc-200 hover:bg-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            }`}
          >
            {card.flipped || card.matched ? card.symbol : "?"}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={reset}
        className="mt-6 cursor-pointer rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        New Game
      </button>
    </div>
  );
}

// ==========================================
// 3. Snake
// ==========================================
const GRID_SIZE = 12;

function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 6, y: 6 }]);
  const [food, setFood] = useState({ x: 3, y: 3 });
  const [dir, setDir] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "w", "W"].includes(e.key) && dir.y !== 1)
        setDir({ x: 0, y: -1 });
      if (["ArrowDown", "s", "S"].includes(e.key) && dir.y !== -1)
        setDir({ x: 0, y: 1 });
      if (["ArrowLeft", "a", "A"].includes(e.key) && dir.x !== 1)
        setDir({ x: -1, y: 0 });
      if (["ArrowRight", "d", "D"].includes(e.key) && dir.x !== -1)
        setDir({ x: 1, y: 0 });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dir]);

  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };
        if (
          head.x < 0 ||
          head.x >= GRID_SIZE ||
          head.y < 0 ||
          head.y >= GRID_SIZE ||
          prev.some((s) => s.x === head.x && s.y === head.y)
        ) {
          setGameOver(true);
          return prev;
        }
        const next = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => s + 1);
          setFood({
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
          });
        } else {
          next.pop();
        }
        return next;
      });
    }, 180);
    return () => clearInterval(interval);
  }, [dir, food, gameOver]);

  const reset = () => {
    setSnake([{ x: 6, y: 6 }]);
    setFood({ x: 3, y: 3 });
    setDir({ x: 1, y: 0 });
    setScore(0);
    setGameOver(false);
  };

  return (
    <div className="flex flex-col items-center">
      <p className="mb-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {gameOver ? `Game Over! Score: ${score}` : `Score: ${score}`}
      </p>
      <div
        className="grid gap-0.5 rounded-xl border border-gray-200 bg-gray-200 p-1.5 dark:border-zinc-700 dark:bg-zinc-800"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1.25rem)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={i}
              className={`h-5 w-5 rounded-xs ${
                isSnake
                  ? "bg-zinc-900 dark:bg-zinc-50"
                  : isFood
                    ? "rounded-full bg-emerald-500"
                    : "bg-white dark:bg-zinc-950"
              }`}
            />
          );
        })}
      </div>
      <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
        Use Arrow Keys or W / A / S / D
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 cursor-pointer rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Restart
      </button>
    </div>
  );
}

// ==========================================
// 4. Reaction Test
// ==========================================
function ReactionGame() {
  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "result">(
    "idle"
  );
  const [startTime, setStartTime] = useState(0);
  const [reaction, setReaction] = useState<number | null>(null);
  const [tooSoon, setTooSoon] = useState(false);

  const start = () => {
    setTooSoon(false);
    setReaction(null);
    setPhase("waiting");
    const delay = 1500 + Math.random() * 2500;
    const timer = setTimeout(() => {
      setStartTime(Date.now());
      setPhase("ready");
    }, delay);
    return () => clearTimeout(timer);
  };

  const handleTap = () => {
    if (phase === "waiting") {
      setTooSoon(true);
      setPhase("idle");
    } else if (phase === "ready") {
      setReaction(Date.now() - startTime);
      setPhase("result");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={phase === "waiting" || phase === "ready" ? handleTap : start}
        className={`flex h-44 w-full max-w-sm cursor-pointer flex-col items-center justify-center rounded-2xl text-lg font-semibold transition-colors ${
          phase === "ready"
            ? "bg-emerald-500 text-white"
            : phase === "waiting"
              ? "bg-amber-500 text-white"
              : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        }`}
      >
        {phase === "idle" &&
          (tooSoon ? "Too soon! Click to retry" : "Click to start")}
        {phase === "waiting" && "Wait for green..."}
        {phase === "ready" && "CLICK NOW!"}
        {phase === "result" && `${reaction} ms — Click to play again`}
      </button>
    </div>
  );
}

// ==========================================
// 5. Number Guess
// ==========================================
function NumberGuessGame() {
  const [target, setTarget] = useState(
    () => Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState("");
  const [hint, setHint] = useState("Pick a number between 1 and 100.");
  const [tries, setTries] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(guess);
    if (!num || num < 1 || num > 100) return;
    setTries((t) => t + 1);
    if (num === target) {
      setHint(`Correct! You got it in ${tries + 1} tries.`);
    } else if (num < target) {
      setHint("Too low! Try higher.");
    } else {
      setHint("Too high! Try lower.");
    }
    setGuess("");
  };

  const reset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setTries(0);
    setHint("Pick a number between 1 and 100.");
  };

  return (
    <div className="flex flex-col items-center">
      <p className="mb-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {hint}
      </p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="number"
          min={1}
          max={100}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="1 - 100"
          className="w-28 rounded-lg border border-gray-300 bg-white px-3 py-2 text-center text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Guess
        </button>
      </form>
      <button
        type="button"
        onClick={reset}
        className="mt-5 cursor-pointer text-xs font-medium text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
      >
        New number
      </button>
    </div>
  );
}

// ==========================================
// 6. Rock Paper Scissors
// ==========================================
function RPSGame() {
  const choices = ["Rock", "Paper", "Scissors"] as const;
  const [result, setResult] = useState("Choose your move!");
  const [score, setScore] = useState({ win: 0, lose: 0, draw: 0 });

  const play = (player: (typeof choices)[number]) => {
    const cpu = choices[Math.floor(Math.random() * 3)];
    if (player === cpu) {
      setResult(`Both chose ${player}. Draw!`);
      setScore((s) => ({ ...s, draw: s.draw + 1 }));
    } else if (
      (player === "Rock" && cpu === "Scissors") ||
      (player === "Paper" && cpu === "Rock") ||
      (player === "Scissors" && cpu === "Paper")
    ) {
      setResult(`${player} beats ${cpu}. You win!`);
      setScore((s) => ({ ...s, win: s.win + 1 }));
    } else {
      setResult(`${cpu} beats ${player}. You lose!`);
      setScore((s) => ({ ...s, lose: s.lose + 1 }));
    }
  };

  return (
    <div className="flex flex-col items-center">
      <p className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {result}
      </p>
      <p className="mb-6 text-xs text-zinc-500 dark:text-zinc-400">
        Wins: {score.win} · Losses: {score.lose} · Draws: {score.draw}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {choices.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => play(c)}
            className="cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-900"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// Main Games Hub Page
// ==========================================
export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const currentMeta = GAMES.find((g) => g.id === activeGame);

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gray-100 px-4 pt-28 pb-16 transition-colors duration-200 dark:bg-zinc-900">
      <Navbar />

      {/* Bouncing Background Shapes */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[12%] left-[8%] h-16 w-16 animate-bounce rounded-full bg-zinc-300/70 dark:bg-zinc-700/50"
          style={{ animationDuration: "3.2s", animationDelay: "0s" }}
        />
        <div
          className="absolute top-[20%] right-[12%] h-12 w-12 animate-bounce rounded-xl bg-gray-300/80 dark:bg-zinc-800/70"
          style={{ animationDuration: "2.8s", animationDelay: "0.4s" }}
        />
        <div
          className="absolute bottom-[18%] left-[15%] h-20 w-20 animate-bounce rounded-2xl bg-zinc-200/90 dark:bg-zinc-800/60"
          style={{ animationDuration: "3.8s", animationDelay: "0.8s" }}
        />
        <div
          className="absolute right-[10%] bottom-[15%] h-14 w-14 animate-bounce rounded-full bg-gray-400/30 dark:bg-zinc-600/40"
          style={{ animationDuration: "3.0s", animationDelay: "1.2s" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {currentMeta ? currentMeta.title : "Games"}
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {currentMeta
              ? currentMeta.description
              : "Pick a game below to start playing."}
          </p>
        </div>

        {/* Active Game View */}
        {activeGame ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white/95 p-8 shadow-sm backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/95">
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="mb-6 cursor-pointer text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              ← Back to Games
            </button>

            {activeGame === "tic-tac-toe" && <TicTacToeGame />}
            {activeGame === "memory" && <MemoryGame />}
            {activeGame === "snake" && <SnakeGame />}
            {activeGame === "reaction" && <ReactionGame />}
            {activeGame === "guess" && <NumberGuessGame />}
            {activeGame === "rps" && <RPSGame />}
          </div>
        ) : (
          /* Games Grid */
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => setActiveGame(game.id)}
                className="group flex cursor-pointer flex-col items-start rounded-2xl border border-gray-200 bg-white/95 p-6 text-left shadow-sm backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/95 dark:hover:border-zinc-600"
              >
                <div className="mb-4 flex w-full items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-xl font-bold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    {game.icon}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {game.tag}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {game.title}
                </h2>
                <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                  {game.description}
                </p>
                <span className="mt-4 text-xs font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                  Play now →
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}