import React, { useEffect, useMemo, useRef, useState } from "react";

const stories = [
  {
    id: "megaterio",
    title: "La primera caza",
    subtitle: "Una aventura colectiva en la región pampeana",
    introVideo: "/videos/Intro_Taller_Elije.mp4",
    startSceneId: "amanecer",
    scenes: {
      amanecer: {
        id: "amanecer",
        type: "narrative",
        title: "Amanecer",
        image: "/images/escena1_amanecer.png",
        voiceText: "Hoy no es un día más. Hoy es tu primera caza.",
        next: "anciana",
      },
      anciana: {
        id: "anciana",
        type: "narrative",
        title: "La anciana",
        image: "/images/escena2_anciana.png",
        voiceText:
          "Hace tiempo que lo siguen. Está herido, pero todavía camina. Tienen que ir a buscar el rastro.",
        next: "rastro_general",
      },
      rastro_general: {
        id: "rastro_general",
        type: "narrative",
        title: "El rastro",
        image: "/images/escena3_rastro_general.png",
        voiceText:
          "El suelo habla. Muchos pasan por acá. Pero solo uno es el que buscan.",
        next: "rastro_detalle",
      },
      rastro_detalle: {
        id: "rastro_detalle",
        type: "choice",
        title: "Elegí un rastro",
        image: "/images/escena3_rastro_detalle.png",
        voiceText:
          "Algunas huellas pesan más. Otras son muchas. Solo unas son las correctas.",
        choices: [
          {
            label: "Seguir las huellas más grandes y profundas",
            next: "hallazgo_megaterio",
          },
          {
            label: "Seguir las huellas más pequeñas y numerosas",
            next: "manada_gliptodontes",
          },
        ],
      },
      hallazgo_megaterio: {
        id: "hallazgo_megaterio",
        type: "narrative",
        title: "Rastro fresco",
        image: "/images/escena4_megaterio.png",
        voiceText: "El rastro es reciente. Está cerca. Ahora el grupo sabe más.",
        next: "escena5_excremento",
      },
      escena5_excremento: {
        id: "escena5_excremento",
        type: "narrative",
        title: "Señales recientes",
        image: "/images/escena5_excremento.png",
        voiceText:
          "El rastro es claro. Encuentran excremento fresco. Todavía está húmedo. El megaterio pasó hace poco. El grupo se detiene. Ahora saben que están cerca.",
        next: "escena6_regreso",
      },
      escena6_regreso: {
        id: "escena6_regreso",
        type: "narrative",
        title: "Regreso al campamento",
        image: "/images/escena6_regreso.png",
        voiceText:
          "Deciden volver. El grupo debe saberlo. No es solo encontrarlo, es prepararse. Lo que vieron cambia todo.",
        next: "escena7_talladores",
      },
      escena7_talladores: {
        id: "escena7_talladores",
        type: "narrative",
        title: "Los talladores",
        image: "/images/escena7_talladores.png",
        voiceText:
          "Se suman a los talladores. Golpe a golpe, la piedra toma forma. Cada decisión cambia la herramienta.",
        next: "escena8_herramienta",
      },
      escena8_herramienta: {
        id: "escena8_herramienta",
        type: "choice",
        title: "Decisión de herramienta",
        image: "/images/escena8_herramienta.png",
        voiceText:
          "Ahora deben decidir. Pueden reacondicionar una herramienta que ya conocen, o intentar crear una nueva.",
        choices: [
          {
            label: "Reacondicionar una herramienta",
            next: "fin_dia",
          },
          {
            label: "Crear una herramienta nueva",
            next: "fin_dia",
          },
        ],
      },
      manada_gliptodontes: {
        id: "manada_gliptodontes",
        type: "timer-choice",
        title: "La manada equivocada",
        image: "/images/escena4_gliptodontes.png",
        voiceText:
          "No era el rastro correcto. Es una manada de gliptodontes. Algo se mueve cerca.",
        timerSeconds: 10,
        choices: [
          { label: "Correr", next: "fin_dia" },
          { label: "Quedarse quietos", next: "fin_dia" },
          { label: "Intervenir", next: "fin_dia" },
        ],
      },
      fin_dia: {
        id: "fin_dia",
        type: "ending",
        title: "Fin del primer día",
        image: "/images/escena5_noche.png",
        voiceText:
          "La noche cae. Mañana ya no vas a mirar. Vas a decidir.",
      },
    },
  },
];

const ATTRACT_VIDEO = "/videos/intro_elije_final.mp4";

function StorySelect({ onSelect }) {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Aventuras del Museo</h1>
          <p className="text-stone-300 text-lg">
            Seleccioná una historia para iniciar la experiencia en pantalla grande.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-stone-900 border border-stone-800 rounded-2xl shadow-xl p-6 space-y-4"
            >
              <div>
                <h2 className="text-stone-100 text-2xl font-semibold">{story.title}</h2>
                <p className="text-stone-400">{story.subtitle}</p>
              </div>
              <button
                className="rounded-2xl bg-stone-700 hover:bg-stone-600 px-4 py-2"
                onClick={() => onSelect(story.id)}
              >
                Iniciar historia nueva
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AttractScreen({ onContinue, onBack }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const tryPlay = async () => {
        try {
          await video.play();
        } catch (e) {
          console.log("Autoplay bloqueado por el navegador", e);
        }
      };
      tryPlay();
    }

    const delay = setTimeout(() => {
      const handleContinue = async (e) => {
        if (e.code === "Space" || e.code === "Enter") {
          if (
            document.fullscreenElement == null &&
            document.documentElement.requestFullscreen
          ) {
            try {
              await document.documentElement.requestFullscreen();
            } catch (err) {
              console.log("No se pudo activar pantalla completa", err);
            }
          }
          onContinue();
        }
      };

      window.addEventListener("keydown", handleContinue);

      return () => {
        window.removeEventListener("keydown", handleContinue);
      };
    }, 300);

    return () => clearTimeout(delay);
  }, [onContinue]);

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden">
      <video
        ref={videoRef}
        src={ATTRACT_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-end p-10 text-center">
        <div className="max-w-4xl space-y-4 mb-8">
          <h1 className="text-5xl md:text-7xl font-bold">Museo de las Ciencias</h1>
          <p className="text-xl md:text-2xl text-stone-200">
            Presioná cualquier tecla o hacé click para comenzar
          </p>
        </div>
        <button
          className="absolute top-6 left-6 rounded-2xl border border-stone-300/50 bg-black/30 px-4 py-2 hover:bg-black/50"
          onClick={onBack}
        >
          Volver al menú
        </button>
      </div>
    </div>
  );
}

function IntroScreen({ story, onContinue, onBack }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = async () => {
      try {
        await video.play();
      } catch (e) {
        console.log("Autoplay bloqueado por el navegador", e);
      }
    };

    tryPlay();
  }, [story.introVideo]);

  return (
    <div className="fixed inset-0 bg-black text-white p-6 overflow-hidden">
      <div className="w-full h-full space-y-4 flex flex-col">
        <div className="flex items-center justify-between">
          <button
            className="rounded-2xl border border-stone-700 px-4 py-2 hover:bg-stone-900"
            onClick={onBack}
          >
            Volver
          </button>
          <div className="text-sm bg-stone-800 px-3 py-1 rounded-full">Intro</div>
        </div>

        <div className="flex-1 bg-stone-950 border border-stone-800 rounded-3xl overflow-hidden">
          <video
            ref={videoRef}
            src={story.introVideo}
            autoPlay
            muted
            playsInline
            preload="auto"
            controls
            className="w-full h-full object-cover"
            onEnded={onContinue}
          />
        </div>

        <div className="flex justify-end">
          <button
            className="rounded-2xl bg-stone-700 hover:bg-stone-600 px-6 py-3"
            onClick={onContinue}
          >
            Saltar intro
          </button>
        </div>
      </div>
    </div>
  );
}

function ScenePlayer({ story, sceneId, onGoHome, onSetScene }) {
  const scene = story?.scenes?.[sceneId];
  const intervalRef = useRef(null);

  if (!story || !scene) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-6">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-xl w-full p-6 space-y-4">
          <h2 className="text-2xl font-semibold">No se pudo cargar la escena</h2>
          <p className="text-stone-300">
            Revisá que la historia tenga un startSceneId válido y que esa escena exista dentro de scenes.
          </p>
          <button
            onClick={onGoHome}
            className="rounded-2xl bg-stone-700 hover:bg-stone-600 px-4 py-2"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  const sceneIds = Object.keys(story.scenes || {});
  const totalScenes = sceneIds.length;
  const sceneIndex = Math.max(sceneIds.indexOf(sceneId) + 1, 1);

  const [timer, setTimer] = useState(
    scene.type === "timer-choice" ? scene.timerSeconds : 0,
  );
  const [timerActive, setTimerActive] = useState(scene.type === "timer-choice");

  useEffect(() => {
    setTimer(scene.type === "timer-choice" ? scene.timerSeconds : 0);
    setTimerActive(scene.type === "timer-choice");

    if (intervalRef.current) clearInterval(intervalRef.current);

    if (scene.type === "timer-choice") {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [scene]);

  const timerProgress = useMemo(() => {
    if (scene.type !== "timer-choice") return 0;
    return (timer / scene.timerSeconds) * 100;
  }, [timer, scene]);

  const handleAdvance = () => {
    if (scene.next) onSetScene(scene.next);
  };

  const handleChoice = (next) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    onSetScene(next);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="text-sm bg-stone-800 px-3 py-1 rounded-full">{story.title}</div>
            <div className="text-sm border border-stone-700 px-3 py-1 rounded-full">
              Escena {sceneIndex}
            </div>
          </div>
          <button
            className="rounded-2xl border border-stone-700 px-4 py-2 hover:bg-stone-900"
            onClick={onGoHome}
          >
            Inicio
          </button>
        </div>

        <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-stone-500"
            style={{ width: `${(sceneIndex / Math.max(totalScenes, 1)) * 100}%` }}
          />
        </div>

        <div className="space-y-4">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden">
            <div className="aspect-[16/9] md:aspect-[21/9] bg-stone-800 overflow-hidden">
              <img
                src={scene.image}
                alt={scene.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-4">
            <div className="bg-stone-900 border border-stone-800 rounded-3xl shadow-xl p-6 space-y-5">
              <h2 className="text-2xl font-semibold">{scene.title}</h2>

              <div className="rounded-2xl bg-stone-800 p-4 text-stone-200 leading-relaxed min-h-[120px] text-lg">
                {scene.voiceText}
              </div>

              {scene.type === "timer-choice" && (
                <div className="space-y-2">
                  <div className="text-stone-300">Tiempo restante: {timer}s</div>
                  <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-stone-500" style={{ width: `${timerProgress}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-stone-900 border border-stone-800 rounded-3xl shadow-xl p-6 space-y-4">
              {scene.type === "narrative" && scene.next && (
                <button
                  className="w-full rounded-2xl bg-stone-700 hover:bg-stone-600 py-3"
                  onClick={handleAdvance}
                >
                  Continuar
                </button>
              )}

              {scene.type === "choice" && (
                <div className="space-y-3">
                  {scene.choices.map((choice) => (
                    <button
                      key={choice.label}
                      className="w-full rounded-2xl text-left bg-stone-700 hover:bg-stone-600 py-4 px-4"
                      onClick={() => handleChoice(choice.next)}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              )}

              {scene.type === "timer-choice" && (
                <div className="space-y-3">
                  {scene.choices.map((choice) => (
                    <button
                      key={choice.label}
                      className="w-full rounded-2xl text-left bg-stone-700 hover:bg-stone-600 py-4 px-4 disabled:opacity-50"
                      onClick={() => handleChoice(choice.next)}
                      disabled={!timerActive && timer === 0}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              )}

              {scene.type === "ending" && (
                <button
                  className="w-full rounded-2xl bg-stone-700 hover:bg-stone-600 py-3"
                  onClick={onGoHome}
                >
                  Volver al inicio
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [phase, setPhase] = useState("select");
  const [sceneId, setSceneId] = useState(null);

  const selectedStory = stories.find((s) => s.id === selectedStoryId) || null;

  const goHome = () => {
    setSelectedStoryId(null);
    setSceneId(null);
    setPhase("select");
  };

  const startStory = (storyId) => {
    const story = stories.find((s) => s.id === storyId);
    setSelectedStoryId(storyId);
    setSceneId(story?.startSceneId || null);
    setPhase("attract");
  };

  if (phase === "select") {
    return <StorySelect onSelect={startStory} />;
  }

  if (!selectedStory) {
    return <StorySelect onSelect={startStory} />;
  }

  if (phase === "attract") {
    return (
      <AttractScreen
        onBack={goHome}
        onContinue={() => setPhase("intro")}
      />
    );
  }

  if (phase === "intro") {
    return (
      <IntroScreen
        story={selectedStory}
        onBack={goHome}
        onContinue={() => setPhase("story")}
      />
    );
  }

  return (
    <ScenePlayer
      story={selectedStory}
      sceneId={sceneId}
      onGoHome={goHome}
      onSetScene={setSceneId}
    />
  );
}