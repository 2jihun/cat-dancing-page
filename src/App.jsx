import './styles/global.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const animation = useAnimation();

  return (
    <Layout>
      <DancingCat
        isPlaying={animation.isPlaying}
        speed={animation.speed}
        currentMove={animation.currentMove}
      />
      <AnimationControls
        isPlaying={animation.isPlaying}
        toggle={animation.toggle}
        speed={animation.speed}
        setSpeed={animation.setSpeed}
        currentMove={animation.currentMove}
        changeMove={animation.changeMove}
        moves={animation.moves}
      />
    </Layout>
  );
}
