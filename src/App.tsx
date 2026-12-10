import { useEffect, useState } from 'react';
import werewolfIcon from './assets/werewolf-icon.png';
import { LibraryScreen } from './features/library/LibraryScreen';
import { CompletedScreen } from './features/offline/completed/CompletedScreen';
import { DealingScreen } from './features/offline/dealing/DealingScreen';
import { QrCardView } from './features/offline/qr/QrCardView';
import { SetupScreen } from './features/offline/setup/SetupScreen';
import { useOfflineGame } from './hooks/useOfflineGame';
import { extractQrTokenFromHash } from './utils/qrCardCodec';
import styles from './App.module.css';

type AppTab = 'game' | 'library';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('game');
  const [qrViewToken, setQrViewToken] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? extractQrTokenFromHash(window.location.hash)
      : null,
  );

  useEffect(() => {
    const handleHashChange = () => {
      setQrViewToken(extractQrTokenFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const {
    state,
    offlineQrEnabled,
    setOfflineQrEnabled,
    validationError,
    adjustRoleQuantity,
    clearSelections,
    startDealing,
    revealCard,
    hideCard,
    openQr,
    closeQr,
    previousPlayer,
    nextPlayer,
    resetToSetup,
    startNewDeal,
  } = useOfflineGame();

  const isDealing = state.phase === 'dealing';
  const currentTab: AppTab = isDealing ? 'game' : activeTab;

  const handleTabChange = (tab: AppTab) => {
    if (isDealing && tab === 'library') {
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartDealing = () => {
    const result = startDealing();
    if (result.valid) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExitQrView = () => {
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
    }
    setQrViewToken(null);
  };

  const hideHeader = isDealing || qrViewToken !== null;

  return (
    <div className={styles.root}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.moon} />
        <svg
          className={styles.forest}
          viewBox="0 0 1400 400"
          preserveAspectRatio="none"
        >
          <path
            fill="#0b1519"
            d="M0 400V310l25-65 30 65 50-126 47 120 33-77 48 93 49-171 65 170 25-75 51 77 70-208 75 202 40-94 36 100 61-169 64 180 30-83 45 78 46-128 45 128 46-192 73 187 43-91 32 90 41-162 62 179 37-86 48 85v80z"
          />
          <path
            fill="#060c10"
            d="M0 400V370l55-154 45 146 32-94 40 101 65-220 70 216 36-92 40 97 48-150 50 148 59-200 56 202 40-95 43 97 65-220 71 210 39-94 49 104 51-166 61 161 51-141 54 141 45-94 48 97 43-138 44 141v40z"
          />
        </svg>
      </div>

      <div className={styles.frame}>
        {!hideHeader && (
          <header className={styles.header}>
            <div className={styles.brand}>
              <div className={styles.brandMark} aria-hidden="true">
                <img
                  src={werewolfIcon}
                  alt=""
                  className={styles.brandIcon}
                />
              </div>
              <div>
                <div className={styles.brandTitle}>MA SÓI</div>
                <div className={styles.brandCaption}>Werewolf</div>
              </div>
            </div>

            <nav className={styles.nav} aria-label="Điều hướng">
              <button
                type="button"
                className={`${styles.navBtn} ${
                  currentTab === 'game' ? styles.navBtnActive : ''
                }`}
                aria-current={currentTab === 'game' ? 'page' : undefined}
                onClick={() => handleTabChange('game')}
              >
                Chia bài
              </button>
              <button
                type="button"
                className={`${styles.navBtn} ${
                  currentTab === 'library' ? styles.navBtnActive : ''
                }`}
                aria-current={currentTab === 'library' ? 'page' : undefined}
                onClick={() => handleTabChange('library')}
              >
                Bộ thẻ bài
              </button>
            </nav>
          </header>
        )}

        <main className={styles.main}>
          {qrViewToken !== null ? (
            <QrCardView token={qrViewToken} onExitToHome={handleExitQrView} />
          ) : currentTab === 'library' ? (
            <LibraryScreen />
          ) : state.phase === 'setup' ? (
            <SetupScreen
              quantities={state.quantities}
              offlineQrEnabled={offlineQrEnabled}
              onToggleOfflineQr={setOfflineQrEnabled}
              validationError={validationError}
              onIncrement={(roleId) => adjustRoleQuantity(roleId, 1)}
              onDecrement={(roleId) => adjustRoleQuantity(roleId, -1)}
              onClearSelections={clearSelections}
              onStartDealing={handleStartDealing}
            />
          ) : state.phase === 'dealing' ? (
            <DealingScreen
              currentIndex={state.currentIndex}
              totalPlayers={state.totalPlayers}
              cardViewState={state.cardViewState}
              visibleCard={state.visibleCard}
              offlineQrEnabled={offlineQrEnabled}
              isQrOpen={state.isQrOpen}
              canGoPreviousPlayer={state.canGoPreviousPlayer}
              canAdvancePlayer={state.canAdvancePlayer}
              hasViewedCurrentPlayer={state.hasViewedCurrentPlayer}
              currentQrToken={state.currentQrToken}
              onReveal={revealCard}
              onHide={hideCard}
              onOpenQr={openQr}
              onCloseQr={closeQr}
              onPreviousPlayer={previousPlayer}
              onNextPlayer={nextPlayer}
              onCancelDeal={resetToSetup}
            />
          ) : (
            <CompletedScreen
              totalPlayers={state.totalPlayers}
              onPlayNewGame={() => {
                startNewDeal();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onReturnToSetup={resetToSetup}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
