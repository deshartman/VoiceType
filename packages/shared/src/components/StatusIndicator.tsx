export type StatusType = 'idle' | 'listening' | 'processing' | 'error';

export interface StatusIndicatorProps {
  status: StatusType;
  message?: string;
  transcript?: string;
  interimTranscript?: string;
}

export function StatusIndicator({
  status,
  message,
  transcript,
  interimTranscript,
}: StatusIndicatorProps) {
  return (
    <div className="status-indicator">
      <div className={`status-badge ${status}`}>
        <StatusIcon status={status} />
        <span className="status-text">{getStatusText(status, message)}</span>
      </div>

      {(transcript || interimTranscript) && (
        <div className="transcript-preview">
          {transcript && <span className="final-transcript">{transcript}</span>}
          {interimTranscript && (
            <span className="interim-transcript">{interimTranscript}</span>
          )}
        </div>
      )}
    </div>
  );
}

function StatusIcon({ status }: { status: StatusType }) {
  switch (status) {
    case 'idle':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <circle cx="8" cy="8" r="4" />
        </svg>
      );

    case 'listening':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="pulse"
        >
          <circle cx="8" cy="8" r="4" fill="currentColor" />
        </svg>
      );

    case 'processing':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="spin"
        >
          <path
            fill="currentColor"
            d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 14a6 6 0 1 1 0-12 6 6 0 0 1 0 12z"
            opacity="0.3"
          />
          <path
            fill="currentColor"
            d="M14 8a6 6 0 0 0-6-6V0a8 8 0 0 1 8 8h-2z"
          />
        </svg>
      );

    case 'error':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="8" cy="8" r="6" />
          <path d="M8 4v4M8 11h.01" strokeLinecap="round" />
        </svg>
      );
  }
}

function getStatusText(status: StatusType, message?: string): string {
  if (message) return message;

  switch (status) {
    case 'idle':
      return 'Ready';
    case 'listening':
      return 'Listening...';
    case 'processing':
      return 'Processing...';
    case 'error':
      return 'Error';
  }
}
