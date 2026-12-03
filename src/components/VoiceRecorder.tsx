import React, { useEffect, useRef, useState } from 'react';
import { Mic, RotateCcw, Square } from 'lucide-react';

interface VoiceRecorderProps {
  label?: string;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  label = 'S’enregistrer à l’oral',
}) => {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    setError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Microphone non supporté par ce navigateur.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setError('Autorisez le micro dans votre navigateur pour pratiquer à voix haute.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const clearRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
  };

  return (
    <div className="voice-recorder">
      <div className="voice-recorder__row">
        {!recording ? (
          <button
            type="button"
            className="voice-btn"
            onClick={startRecording}
          >
            <Mic size={14} />
            <span>{audioUrl ? 'Réenregistrer ma voix' : label}</span>
          </button>
        ) : (
          <button
            type="button"
            className="voice-btn is-recording"
            onClick={stopRecording}
          >
            <Square size={13} />
            <span>Arrêter l’enregistrement…</span>
          </button>
        )}

        {audioUrl && !recording && (
          <div className="voice-recorder__playback">
            <audio controls src={audioUrl} className="voice-audio" />
            <button
              type="button"
              className="audio-player__icon-btn"
              onClick={clearRecording}
              title="Effacer l’enregistrement"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        )}
      </div>
      {error && <div className="voice-recorder__err">{error}</div>}
    </div>
  );
};
