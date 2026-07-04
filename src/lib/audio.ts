// =====================================================
// SISTEMA DE AUDIO
// Compatible con TanStack Start + SSR
// =====================================================

import backgroundMain from "@/assets/sounds/background_main.wav";
import backgroundStory from "@/assets/sounds/background_story.wav";
import backgroundBrushing from "@/assets/sounds/background_brushing.wav";
import backgroundQuiz from "@/assets/sounds/background_quiz.wav";
import backgroundWin from "@/assets/sounds/background_win.wav";

import click from "@/assets/sounds/click.wav";
import brush from "@/assets/sounds/brush.wav";
import toothClean from "@/assets/sounds/tooth_clean.wav";
import star from "@/assets/sounds/star.wav";
import success from "@/assets/sounds/success.wav";
import error from "@/assets/sounds/error.wav";
import victory from "@/assets/sounds/victory.wav";
import catHappy from "@/assets/sounds/cat_happy.wav";
import monkeyHappy from "@/assets/sounds/monkey_happy.wav";
import magic from "@/assets/sounds/magic.wav";
import confetti from "@/assets/sounds/confetti.wav";

type SoundMap = Record<string, HTMLAudioElement>;

let sounds: SoundMap | null = null;

export function initializeAudio() {

    if (typeof window === "undefined") return;

    if (sounds) return;

    sounds = {

        backgroundMain: new Audio(backgroundMain),
        backgroundStory: new Audio(backgroundStory),
        backgroundBrushing: new Audio(backgroundBrushing),
        backgroundQuiz: new Audio(backgroundQuiz),
        backgroundWin: new Audio(backgroundWin),

        click: new Audio(click),
        brush: new Audio(brush),
        toothClean: new Audio(toothClean),
        star: new Audio(star),
        success: new Audio(success),
        error: new Audio(error),
        victory: new Audio(victory),
        catHappy: new Audio(catHappy),
        monkeyHappy: new Audio(monkeyHappy),
        magic: new Audio(magic),
        confetti: new Audio(confetti)

    };

    Object.values(sounds).forEach(audio => {

        audio.preload = "auto";

    });

    sounds.backgroundMain.loop = true;
    sounds.backgroundStory.loop = true;
    sounds.backgroundBrushing.loop = true;
    sounds.backgroundQuiz.loop = true;
    sounds.backgroundWin.loop = true;

    sounds.backgroundMain.volume = 0.25;
    sounds.backgroundStory.volume = 0.22;
    sounds.backgroundBrushing.volume = 0.22;
    sounds.backgroundQuiz.volume = 0.18;
    sounds.backgroundWin.volume = 0.30;

}

export function play(name: keyof SoundMap) {

    if (!sounds) return;

    const audio = sounds[name];

    if (!audio) return;

    audio.currentTime = 0;

    audio.play().catch(() => {});

}

export function playMusic(name: keyof SoundMap) {

    if (!sounds) return;

    Object.values(sounds).forEach(audio => {

        if (audio.loop) {

            audio.pause();
            audio.currentTime = 0;

        }

    });

    sounds[name].play().catch(() => {});

}