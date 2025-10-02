import './App.css';
import StartScreen from './components/StartScreen/StartScreen';
import { usePageTracking } from './hooks/usePageTracking'; 

function App() {
  usePageTracking(); // Хук для инициализации и отслеживания аналитики

  return (
    <StartScreen />
  );
}

export default App;