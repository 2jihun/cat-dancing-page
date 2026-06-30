import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const moveLabels = {
  dance: '댄스',
  spin: '스핀',
  bounce: '점프',
  wiggle: '흔들기',
};

export default function DancingCat({ isPlaying, speed, currentMove }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  };

  return (
    <div className="cat-stage">
      <div className="spotlight" />
      <div className="music-notes" aria-hidden="true">
        {isPlaying && (
          <>
            <span className="note n1">♪</span>
            <span className="note n2">♫</span>
            <span className="note n3">♩</span>
            <span className="note n4">♬</span>
          </>
        )}
      </div>

      <div
        className={`cat-wrapper cat-${currentMove}`}
        style={animationStyle}
        role="img"
        aria-label={`춤추는 고양이 - ${moveLabels[currentMove]} 동작`}
      >
        <img src={catSvg} alt="Dancing cat" className="cat-image" />
      </div>

      <div className="dance-floor" />

      {isPlaying && (
        <div className="move-badge">
          {moveLabels[currentMove]}
        </div>
      )}
    </div>
  );
}
