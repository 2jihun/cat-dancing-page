import '../styles/controls.css';

const moveLabels = {
  dance: '💃 댄스',
  spin: '🌀 스핀',
  bounce: '⬆️ 점프',
  wiggle: '〰️ 흔들기',
};

export default function AnimationControls({ isPlaying, toggle, speed, setSpeed, currentMove, changeMove, moves }) {
  return (
    <div className="controls" role="region" aria-label="애니메이션 컨트롤">
      <button
        className={`btn-play ${isPlaying ? 'playing' : 'paused'}`}
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '정지' : '재생'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '재생'}</span>
      </button>

      <div className="move-buttons" role="group" aria-label="댄스 동작 선택">
        {moves.map(move => (
          <button
            key={move}
            className={`btn-move ${currentMove === move ? 'active' : ''}`}
            onClick={() => changeMove(move)}
            aria-pressed={currentMove === move}
          >
            {moveLabels[move]}
          </button>
        ))}
      </div>

      <div className="speed-control">
        <label htmlFor="speed-slider" className="speed-label">
          속도: <span className="speed-value">{speed.toFixed(1)}x</span>
        </label>
        <input
          id="speed-slider"
          type="range"
          min="0.5"
          max="3"
          step="0.5"
          value={speed}
          onChange={e => setSpeed(Number(e.target.value))}
          className="slider"
          aria-label="애니메이션 속도"
        />
        <div className="speed-marks">
          <span>느리게</span>
          <span>빠르게</span>
        </div>
      </div>
    </div>
  );
}
