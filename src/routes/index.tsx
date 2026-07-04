import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import SEBASTIAN from "@/assets/images/sebastian.png";
import BIGOTES from "@/assets/images/bigotes.png";
import clickSound from "@/assets/sounds/click.wav";
import backgroundMain from "@/assets/sounds/background_main.wav";
import backgroundStory from "@/assets/sounds/background_story.wav";
import backgroundBrushing from "@/assets/sounds/background_brushing.wav";
import backgroundQuiz from "@/assets/sounds/background_quiz.wav";
import backgroundWin from "@/assets/sounds/background_win.wav";

export const Route = createFileRoute("/")({
  component: Game,
});



type Scene = "intro" | "story" | "brush" | "quiz" | "win";

function Game() {
  const [scene, setScene] = useState<Scene>("intro");
  const [stars, setStars] = useState(0);

  // ===============================
    // SONIDO DEL BOTÓN
    // ===============================
    const clickAudio = useMemo(() => {

        const audio = new Audio(clickSound);

        audio.volume = 0.8;

        return audio;

    }, []);


    // ===============================
    // REPRODUCTOR DE MÚSICA
    // ===============================
    const musicPlayer = useMemo(() => {

        const audio = new Audio();

        audio.loop = true;
        audio.volume = 0.25;

        return audio;

    }, []);

    const addStar = () => setStars((s) => Math.min(s + 1, 3));
    // ===============================
    // CAMBIO DE MÚSICA SEGÚN LA ESCENA
    // ===============================
    useEffect(() => {

        let music = "";

        switch (scene) {

            case "story":
                music = backgroundStory;
                break;

            case "brush":
                music = backgroundBrushing;
                break;

            case "quiz":
                music = backgroundQuiz;
                break;

            case "win":
                music = backgroundWin;
                break;

            default:
                musicPlayer.pause();
                musicPlayer.currentTime = 0;
                return;

        }

        if (musicPlayer.src !== music) {

            musicPlayer.pause();

            musicPlayer.src = music;

            musicPlayer.currentTime = 0;

            musicPlayer.play().catch(() => {});

        }

    }, [scene, musicPlayer]);
  

  return (
    <main className="min-h-screen w-full overflow-hidden">
      <Header stars={stars} onHome={() => setScene("intro")} />
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-4">

        {scene === "intro" && (
          <Intro
          clickAudio={clickAudio}
          onStart={() => setScene("story")}
          />
        )}

        {scene === "story" && (
          <Story
            onDone={() => {
              addStar();
              setScene("brush");
            }}
          />
        )}

        {scene === "brush" && (
          <BrushScene
            onDone={() => {
              addStar();
              setScene("quiz");
            }}
          />
        )}
        {scene === "quiz" && (
          <QuizScene
            onDone={() => {
              addStar();
              setScene("win");
            }}
          />
        )}
        {scene === "win" && (
          <Win
            onRestart={() => {
              setStars(0);
              setScene("intro");
            }}
          />
        )}
      </div>
    </main>
  );
  }
// fin de la funcion game//


function Header({ stars, onHome }: { stars: number; onHome: () => void }) {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
      <button onClick={onHome} className="flex items-center gap-2 text-left">
        <span className="text-3xl">🦷</span>
        <span className="text-xl font-bold leading-tight">
          Higiene Oral
          <span className="block text-xs font-medium text-muted-foreground">
            con Bigotes y Sebastián
          </span>
        </span>
      </button>
      <div className="flex items-center gap-1 rounded-full bg-white/70 px-4 py-2 shadow-md backdrop-blur">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`text-2xl transition ${i < stars ? "" : "grayscale opacity-30"}`}>
            ⭐
          </span>
        ))}
      </div>
    </header>
  );
}
// fin de la funcion header//

function Bubble({ children, side = "left" }: { children: React.ReactNode; side?: "left" | "right" }) {
  return (
    <div
      className={`animate-pop relative max-w-sm rounded-3xl bg-white px-5 py-3 text-lg font-semibold shadow-xl ${
        side === "left" ? "rounded-bl-sm" : "rounded-br-sm"
      }`}
    >
      {children}
    </div>
  );
}
/* ---------- fin funcion bubble ---------- */


/* ---------- INTRO ---------- */
function Intro({
    onStart,
    clickAudio,
  }: {
      onStart: () => void;
      clickAudio: HTMLAudioElement;
      
  }) {
  return (
    <section className="mt-6 grid gap-8 rounded-[2rem] bg-white/60 p-8 shadow-xl backdrop-blur md:grid-cols-2 md:items-center">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
          ¡Sonrisas sanas y brillantes!
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Bigotes aprende con Sebastián a cepillarse los dientes después de comer.
          ¿Nos ayudas a cuidar su sonrisa?
        </p>

        <button
          onClick={() => {
            // Sonido del botón
          clickAudio.currentTime = 0;
          clickAudio.play().catch(() => {});

          // Iniciar música
          //musicPlayer.pause();
          //musicPlayer.src = backgroundStory;
          //musicPlayer.currentTime = 0;
          //musicPlayer.play().catch(() => {});

          // Cambiar de escena
          onStart();
          }}
          className="btn-toy mt-6 bg-primary text-primary-foreground"
        >
          ▶ Empezar juego
        </button>

        <p className="mt-4 text-sm text-muted-foreground">3 escenas • Para niños de 5 y 6 años</p>
      </div>
      <div className="relative flex items-center justify-center gap-2">
        <img src={BIGOTES} alt="Gato Bigotes" className="animate-float w-40 md:w-56" />
        <img src={SEBASTIAN} alt="Mono Sebastián" className="animate-float w-40 md:w-56" style={{ animationDelay: "0.6s" }} />
      </div>
    </section>
  );
}
/*Fin de la funcion intro*/ 

/* ---------- SCENE 1: STORY ---------- */
const STORY_LINES = [
  { who: "sebastian", text: "¡Hola Bigotes! Acabamos de comer. ¿Sabes qué toca ahora?" },
  { who: "bigotes", text: "Mmm... ¿una siesta en la luna? 🌙" },
  { who: "sebastian", text: "¡Jeje! No. ¡Toca cepillarnos los dientes! 🪥" },
  { who: "bigotes", text: "¿Y por qué es tan importante, Sebastián?" },
  { who: "sebastian", text: "Así los bichitos no dañan tus dientes y tu sonrisa brilla. ¡Vamos!" },
];

function Story({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const line = STORY_LINES[i];
  const isSeb = line.who === "sebastian";
  const last = i === STORY_LINES.length - 1;

  return (
    <section className="mt-4 rounded-[2rem] bg-gradient-to-b from-white/70 to-mint/40 p-6 shadow-xl">
      <SceneTitle n={1} title="La historia de Bigotes y Sebastián" />
      <div className="mt-6 grid min-h-[340px] items-end gap-6 md:grid-cols-2">
        <div className={`flex flex-col items-center gap-3 ${isSeb ? "" : "opacity-40"}`}>
          {isSeb && <Bubble side="left">{line.text}</Bubble>}
          <img src={SEBASTIAN} alt="Sebastián" className={`w-40 md:w-52 ${isSeb ? "animate-wiggle" : ""}`} />
          <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold">Sebastián</span>
        </div>
        <div className={`flex flex-col items-center gap-3 ${!isSeb ? "" : "opacity-40"}`}>
          {!isSeb && <Bubble side="right">{line.text}</Bubble>}
          <img src={BIGOTES} alt="Bigotes" className={`w-40 md:w-52 ${!isSeb ? "animate-wiggle" : ""}`} />
          <span className="rounded-full bg-bubble px-3 py-1 text-sm font-bold">Bigotes</span>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-1">
          {STORY_LINES.map((_, k) => (
            <span key={k} className={`h-2 w-6 rounded-full ${k <= i ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
        <button
          onClick={() => (last ? onDone() : setI(i + 1))}
          className="btn-toy bg-primary text-primary-foreground"
        >
          {last ? "¡A cepillar! →" : "Siguiente →"}
        </button>
      </div>
    </section>
  );
}

/* ---------- SCENE 2: BRUSH ---------- */
type Zone = { id: string; label: string; x: number; y: number };
const ZONES: Zone[] = [
  { id: "up-l", label: "Arriba izquierda", x: 25, y: 30 },
  { id: "up-r", label: "Arriba derecha", x: 75, y: 30 },
  { id: "front", label: "Adelante", x: 50, y: 55 },
  { id: "dn-l", label: "Abajo izquierda", x: 25, y: 78 },
  { id: "dn-r", label: "Abajo derecha", x: 75, y: 78 },
];

function BrushScene({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState<Record<string, number>>({});
  const target = 100;
  const doneCount = ZONES.filter((z) => (progress[z.id] ?? 0) >= target).length;
  const allDone = doneCount === ZONES.length;

  const brush = (id: string) => {
    setProgress((p) => ({ ...p, [id]: Math.min((p[id] ?? 0) + 12, target) }));
  };

  return (
    <section className="mt-4 rounded-[2rem] bg-white/70 p-6 shadow-xl">
      <SceneTitle n={2} title="¡Cepillemos los dientes de Bigotes!" />
      <p className="mt-2 text-center text-muted-foreground">
        Toca cada zona de la boca varias veces hasta que quede limpia ✨
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_260px] md:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-md">
          {/* Mouth */}
          <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-pink-200 to-pink-400 shadow-inner" />
          <div className="absolute inset-6 rounded-[50%] bg-gradient-to-b from-red-300 to-red-500" />
          {/* Teeth zones */}
          {ZONES.map((z) => {
            const pct = progress[z.id] ?? 0;
            const done = pct >= target;
            return (
              <button
                key={z.id}
                onPointerDown={() => brush(z.id)}
                onPointerEnter={(e) => e.buttons && brush(z.id)}
                aria-label={z.label}
                style={{ left: `${z.x}%`, top: `${z.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border-4 border-white bg-white/95 p-2 shadow-lg transition active:scale-90"
              >
                <div className="relative h-14 w-14 rounded-xl bg-gradient-to-b from-white to-yellow-100 overflow-hidden">
                  {!done && (
                    <div
                      className="absolute inset-0 bg-yellow-500/70"
                      style={{ clipPath: `inset(${pct}% 0 0 0)` }}
                    />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center text-2xl">
                    {done ? "✨" : "🦷"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-4">
          <img src={BIGOTES} alt="Bigotes" className="w-32 animate-float" />
          <div className="w-full rounded-2xl bg-mint/50 p-4">
            <p className="text-sm font-bold text-mint-foreground">Progreso</p>
            <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                style={{ width: `${(doneCount / ZONES.length) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm">
              {doneCount} / {ZONES.length} zonas limpias
            </p>
          </div>
          <button
            disabled={!allDone}
            onClick={onDone}
            className="btn-toy bg-accent text-accent-foreground disabled:opacity-40"
          >
            {allDone ? "¡Súper! Siguiente →" : "Cepilla todas las zonas"}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- SCENE 3: QUIZ ---------- */
type Q = { q: string; opts: { t: string; ok: boolean; emoji: string }[] };
const QUESTIONS: Q[] = [
  {
    q: "¿Cuándo debemos cepillarnos los dientes?",
    opts: [
      { t: "Después de comer", ok: true, emoji: "🍽️" },
      { t: "Solo los domingos", ok: false, emoji: "📅" },
      { t: "Nunca", ok: false, emoji: "🙅" },
    ],
  },
  {
    q: "¿Qué necesitamos para cepillarnos?",
    opts: [
      { t: "Cepillo y crema dental", ok: true, emoji: "🪥" },
      { t: "Un balón", ok: false, emoji: "⚽" },
      { t: "Un lápiz", ok: false, emoji: "✏️" },
    ],
  },
  {
    q: "¿Qué alimento cuida más tus dientes?",
    opts: [
      { t: "Frutas y agua", ok: true, emoji: "🍎" },
      { t: "Muchos dulces", ok: false, emoji: "🍬" },
      { t: "Refrescos", ok: false, emoji: "🥤" },
    ],
  },
];

function QuizScene({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = QUESTIONS[i];

  const choose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    setTimeout(() => {
      if (q.opts[idx].ok) {
        if (i === QUESTIONS.length - 1) onDone();
        else {
          setI(i + 1);
          setPicked(null);
        }
      } else {
        setPicked(null);
      }
    }, 900);
  };

  return (
    <section className="mt-4 rounded-[2rem] bg-white/70 p-6 shadow-xl">
      <SceneTitle n={3} title="Juego de preguntas" />
      <div className="mt-4 flex items-center justify-center gap-4">
        <img src={SEBASTIAN} alt="Sebastián" className="w-24 animate-wiggle" />
        <Bubble>{q.q}</Bubble>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {q.opts.map((o, idx) => {
          const isPicked = picked === idx;
          const state = isPicked ? (o.ok ? "ok" : "bad") : "idle";
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              className={`animate-pop flex flex-col items-center gap-2 rounded-3xl border-4 p-5 text-lg font-bold shadow-lg transition ${
                state === "ok"
                  ? "border-mint bg-mint text-mint-foreground scale-105"
                  : state === "bad"
                    ? "border-destructive bg-destructive/20 animate-wiggle"
                    : "border-white bg-white hover:-translate-y-1"
              }`}
            >
              <span className="text-5xl">{o.emoji}</span>
              <span>{o.t}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-1">
        {QUESTIONS.map((_, k) => (
          <span key={k} className={`h-2 w-8 rounded-full ${k <= i ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>
    </section>
  );
}

/* ---------- WIN ---------- */
function Win({ onRestart }: { onRestart: () => void }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2,
        emoji: ["⭐", "✨", "🦷", "💧", "🪥"][i % 5],
      })),
    [],
  );
  return (
    <section className="relative mt-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent/60 to-bubble/70 p-8 text-center shadow-xl">
      {confetti.map((c, i) => (
        <span
          key={i}
          className="animate-float pointer-events-none absolute text-3xl"
          style={{ left: `${c.left}%`, top: `${(i * 13) % 90}%`, animationDelay: `${c.delay}s` }}
        >
          {c.emoji}
        </span>
      ))}
      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold md:text-5xl">¡Lo lograste! 🎉</h2>
        <p className="mx-auto mt-3 max-w-lg text-lg">
          Bigotes tiene una sonrisa sana y brillante gracias a ti. Recuerda cepillarte
          después de comer, ¡como Sebastián!
        </p>
        <div className="my-6 flex justify-center gap-4">
          <img src={BIGOTES} alt="Bigotes" className="w-32 animate-float" />
          <img src={SEBASTIAN} alt="Sebastián" className="w-32 animate-float" style={{ animationDelay: "0.5s" }} />
        </div>
        <div className="mb-6 text-5xl">⭐⭐⭐</div>
        <button onClick={onRestart} className="btn-toy bg-primary text-primary-foreground">
          🔄 Jugar de nuevo
        </button>
      </div>
    </section>
  );
}

function SceneTitle({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="rounded-full bg-primary px-4 py-1 text-sm font-bold text-primary-foreground">
        Escena {n}
      </span>
      <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
    </div>
  );
}
