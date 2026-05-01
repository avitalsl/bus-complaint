import { useEffect } from 'react';
import styles from './App.module.css';
import { useAppStore } from './store/useAppStore';
import { ComposeScreen } from './ui/screens/ComposeScreen';
import { HistoryScreen } from './ui/screens/HistoryScreen';
import { HomeScreen } from './ui/screens/HomeScreen';
import { PreviewScreen } from './ui/screens/PreviewScreen';

export default function App() {
  const currentScreen = useAppStore((s) => s.currentScreen);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className={styles.shell}>
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'compose' && <ComposeScreen />}
      {currentScreen === 'preview' && <PreviewScreen />}
      {currentScreen === 'history' && <HistoryScreen />}
    </div>
  );
}
