import { useCallback, useEffect, useRef, useState } from "react";
import type { BeatTrack } from "@/data/beats";

export interface AudioData {
  bass: number;
  subBass: number;
}

export function useAudio(tracks: BeatTrack[], initialIndex = 0) {
  const startingIndex = tracks.length === 0
    ? 0
    : Math.min(Math.max(initialIndex, 0), tracks.length - 1);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const dataRef = useRef<Uint8Array | null>(null);
  const tracksRef = useRef(tracks);
  const playingRef = useRef(false);
  const shuffleRef = useRef(false);
  const bassRef = useRef<AudioData>({ bass: 0, subBass: 0 });
  const currentIndexRef = useRef(startingIndex);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [currentIndex, setCurrentIndex] = useState(startingIndex);
  const [shuffleEnabled, setShuffleEnabled] = useState(false);

  const currentTrack = tracks[currentIndex] ?? tracks[0] ?? null;

  const getNextIndex = useCallback((fromIndex: number) => {
    const playlist = tracksRef.current;

    if (playlist.length <= 1) return fromIndex;

    if (shuffleRef.current) {
      let nextIndex = fromIndex;

      while (nextIndex === fromIndex) {
        nextIndex = Math.floor(Math.random() * playlist.length);
      }

      return nextIndex;
    }

    return (fromIndex + 1) % playlist.length;
  }, []);

  const handleTrackEnd = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextIndex = getNextIndex(currentIndexRef.current);

    if (nextIndex === currentIndexRef.current) {
      audio.currentTime = 0;
      audio.play().catch(() => {
        playingRef.current = false;
        setPlaying(false);
      });
      return;
    }

    currentIndexRef.current = nextIndex;
    setCurrentIndex(nextIndex);
  }, [getNextIndex]);

  const init = useCallback(() => {
    if (ctxRef.current || tracksRef.current.length === 0) return;

    const track = tracksRef.current[currentIndexRef.current];
    if (!track) return;

    const audio = new Audio(track.src);
    audio.crossOrigin = "anonymous";
    audio.preload = "auto";
    audio.loop = false;
    audio.onended = handleTrackEnd;
    audioRef.current = audio;

    const ctx = new AudioContext();
    ctxRef.current = ctx;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.8;
    analyserRef.current = analyser;

    const source = ctx.createMediaElementSource(audio);
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gainRef.current = gain;

    source.connect(gain);
    gain.connect(analyser);
    analyser.connect(ctx.destination);

    dataRef.current = new Uint8Array(analyser.frequencyBinCount);
  }, [handleTrackEnd, volume]);

  const togglePlay = useCallback(() => {
    if (!ctxRef.current) {
      init();
      setTimeout(() => {
        const audio = audioRef.current;
        const ctx = ctxRef.current;
        if (audio && ctx) {
          if (ctx.state === "suspended") ctx.resume();
          audio.play().then(() => {
            playingRef.current = true;
            setPlaying(true);
          }).catch(() => {});
        }
      }, 50);
      return;
    }

    const audio = audioRef.current;
    const ctx = ctxRef.current;
    if (!audio || !ctx) return;
    if (ctx.state === "suspended") ctx.resume();

    if (audio.paused) {
      audio.play().then(() => {
        playingRef.current = true;
        setPlaying(true);
      }).catch(() => {});
    } else {
      audio.pause();
      playingRef.current = false;
      setPlaying(false);
    }
  }, [init]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (gainRef.current) gainRef.current.gain.value = next ? 0 : volume;
      return next;
    });
  }, [volume]);

  const changeVolume = useCallback((v: number) => {
    setVolume(v);
    if (gainRef.current && !muted) gainRef.current.gain.value = v;
  }, [muted]);

  const toggleShuffle = useCallback(() => {
    setShuffleEnabled((enabled) => {
      const next = !enabled;
      shuffleRef.current = next;
      return next;
    });
  }, []);

  const selectTrack = useCallback((index: number) => {
    if (index < 0 || index >= tracksRef.current.length) return;

    currentIndexRef.current = index;
    setCurrentIndex(index);
  }, []);

  // Stable ref — never changes identity, safe to use in animation loops
  const getBass = useRef(() => {
    const analyser = analyserRef.current;
    const data = dataRef.current;

    if (analyser && data && playingRef.current) {
      analyser.getByteFrequencyData(data as Uint8Array<ArrayBuffer>);

      const sampleRate = ctxRef.current?.sampleRate || 44100;
      const binSize = sampleRate / analyser.fftSize;

      const subBassEnd = Math.ceil(80 / binSize);
      let subBassSum = 0;
      for (let i = 0; i < subBassEnd && i < data.length; i++) subBassSum += data[i];

      const bassEnd = Math.ceil(250 / binSize);
      let bassSum = 0;
      for (let i = 0; i < bassEnd && i < data.length; i++) bassSum += data[i];

      bassRef.current = {
        bass: bassEnd > 0 ? bassSum / (bassEnd * 255) : 0,
        subBass: subBassEnd > 0 ? subBassSum / (subBassEnd * 255) : 0,
      };
    }

    return bassRef.current;
  }).current;

  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    shuffleRef.current = shuffleEnabled;
  }, [shuffleEnabled]);

  useEffect(() => {
    if (tracks.length === 0) {
      audioRef.current?.pause();
      playingRef.current = false;
      setPlaying(false);
      return;
    }

    setCurrentIndex((index) => Math.min(index, tracks.length - 1));
  }, [tracks.length]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.src;
    audio.load();

    if (playingRef.current) {
      audio.play().then(() => {
        setPlaying(true);
      }).catch(() => {
        playingRef.current = false;
        setPlaying(false);
      });
    }
  }, [currentTrack]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.onended = null;
      }
      ctxRef.current?.close();
    };
  }, []);

  return {
    playing,
    muted,
    volume,
    currentIndex,
    currentTrack,
    playlist: tracks,
    shuffleEnabled,
    togglePlay,
    toggleMute,
    toggleShuffle,
    changeVolume,
    selectTrack,
    getBass,
  };
}
