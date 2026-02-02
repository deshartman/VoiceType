export interface TranscriptionViewProps {
  transcript: string;
  interimTranscript?: string;
  confidence?: number;
  showConfidence?: boolean;
}

export function TranscriptionView({
  transcript,
  interimTranscript,
  confidence,
  showConfidence = false,
}: TranscriptionViewProps) {
  const hasContent = transcript || interimTranscript;

  return (
    <div className="transcription-view">
      {!hasContent && (
        <div className="transcription-empty">
          <p>Start speaking to see your transcription here...</p>
        </div>
      )}

      {hasContent && (
        <div className="transcription-content">
          {transcript && (
            <div className="transcript-final">{transcript}</div>
          )}
          {interimTranscript && (
            <div className="transcript-interim">{interimTranscript}</div>
          )}
        </div>
      )}

      {showConfidence && confidence !== undefined && transcript && (
        <div className="transcription-meta">
          <span className="confidence-label">Confidence:</span>
          <div className="confidence-bar">
            <div
              className="confidence-fill"
              style={{ width: `${confidence * 100}%` }}
            />
          </div>
          <span className="confidence-value">
            {Math.round(confidence * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
