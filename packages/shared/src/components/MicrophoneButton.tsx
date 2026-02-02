export interface MicrophoneButtonProps {
  isListening: boolean;
  isAvailable: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function MicrophoneButton({
  isListening,
  isAvailable,
  onClick,
  disabled = false,
}: MicrophoneButtonProps) {
  if (!isAvailable) {
    return (
      <div className="mic-button-container">
        <button
          className="mic-button unavailable"
          disabled
          title="Speech recognition not available"
        >
          <MicIcon />
          <span className="sr-only">Speech recognition not available</span>
        </button>
        <p className="mic-status">Speech recognition not supported</p>
      </div>
    );
  }

  return (
    <div className="mic-button-container">
      <button
        className={`mic-button ${isListening ? 'listening' : 'idle'}`}
        onClick={onClick}
        disabled={disabled}
        title={isListening ? 'Stop recording' : 'Start recording'}
      >
        {isListening ? <MicActiveIcon /> : <MicIcon />}
        <span className="sr-only">
          {isListening ? 'Stop recording' : 'Start recording'}
        </span>
      </button>
      <p className="mic-status">
        {isListening ? 'Listening...' : 'Click to start'}
      </p>
    </div>
  );
}

function MicIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

function MicActiveIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}
