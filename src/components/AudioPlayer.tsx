import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  src: string;
  label?: string;
  startTime?: number;
  endTime?: number;
  compact?: boolean;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  src,
  label,
  startTime,
  endTime,
  compact = false,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  const segStart = startTime ?? 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaying(false);
    setCurrent(0);
  }, [src, startTime, endTime]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      if (startTime !== undefined) {
        if (audio.currentTime < segStart || (endTime !== undefined && audio.currentTime >= endTime - 0.1)) {
          audio.currentTime = segStart;
        }
      }
      audio.playbackRate = speed;
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const replay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = segStart;
    audio.playbackRate = speed;
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const cycleSpeed = () => {
    const next = speed === 1 ? 0.8 : speed === 0.8 ? 1.15 : 1;
    setSpeed(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  };

  const effectiveDuration =
    endTime !== undefined ? Math.max(0.1, endTime - segStart) : Math.max(0.1, duration);
  const effectiveCurrent = Math.max(0, current - segStart);
  const pct = Math.min(100, (effectiveCurrent / effectiveDuration) * 100);

  return (
    <div className={`audio-player ${compact ? 'audio-player--compact' : ''}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrent(t);
          if (endTime !== undefined && t >= endTime) {
            e.currentTarget.pause();
            setPlaying(false);
          }
        }}
        onEnded={() => setPlaying(false)}
      />

      <button
        type="button"
        className="audio-player__play"
        onClick={togglePlay}
        aria-label={playing ? 'Pause' : 'Écouter'}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>

      <div className="audio-player__body">
        {label && (
          <div className="audio-player__label">
            <Volume2 size={14} />
            <span>{label}</span>
          </div>
        )}
        <div className="audio-player__controls-row">
          <div
            className="audio-player__bar"
            onClick={(e) => {
              const audio = audioRef.current;
              if (!audio) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              audio.currentTime = segStart + ratio * effectiveDuration;
              setCurrent(audio.currentTime);
            }}
          >
            <div className="audio-player__fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="audio-player__time">
            {formatTime(effectiveCurrent)} / {formatTime(effectiveDuration)}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="audio-player__icon-btn"
        onClick={replay}
        title="Réécouter depuis le début"
      >
        <RotateCcw size={14} />
      </button>
      <button
        type="button"
        className="audio-player__speed"
        onClick={cycleSpeed}
        title="Changer la vitesse"
      >
        {speed}×
      </button>
    </div>
  );
};
