import { useCallback, useEffect, useRef, useState } from 'react';
import { ROLES } from '../data/roles';
import {
  OfflineGameService,
  type OfflineGameServiceOptions,
} from '../services/game/offlineGameService';
import type { GamePublicState } from '../services/game/gameService';
import type { ValidationResult } from '../types/game';
import {
  loadOfflineQrEnabled,
  loadSavedQuantities,
  saveOfflineQrEnabled,
  saveQuantities,
} from '../utils/storage';

export function useOfflineGame(options?: OfflineGameServiceOptions) {
  const serviceRef = useRef<OfflineGameService | null>(null);
  if (!serviceRef.current) {
    serviceRef.current = new OfflineGameService({
      roles: options?.roles ?? ROLES,
      initialQuantities: options?.initialQuantities ?? loadSavedQuantities(ROLES),
      randomFn: options?.randomFn,
    });
  }

  const [state, setState] = useState<GamePublicState>(() =>
    serviceRef.current!.getState(),
  );
  const [offlineQrEnabled, setOfflineQrEnabledState] = useState<boolean>(() =>
    loadOfflineQrEnabled(),
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const sync = useCallback(() => {
    setState(serviceRef.current!.getState());
  }, []);

  // Persist only host setup quantities whenever setup changes
  useEffect(() => {
    saveQuantities(state.quantities);
  }, [state.quantities]);

  const setOfflineQrEnabled = useCallback((enabled: boolean) => {
    setOfflineQrEnabledState(enabled);
    saveOfflineQrEnabled(enabled);
  }, []);

  // Privacy guard: auto-hide revealed card if app/tab goes to background
  useEffect(() => {
    if (state.phase !== 'dealing' || state.cardViewState !== 'revealing') {
      return;
    }

    const handleBackground = () => {
      if (document.visibilityState === 'hidden') {
        if (serviceRef.current!.hideCard()) {
          sync();
        }
      }
    };

    const handleBlur = () => {
      if (serviceRef.current!.hideCard()) {
        sync();
      }
    };

    document.addEventListener('visibilitychange', handleBackground);
    window.addEventListener('blur', handleBlur);
    return () => {
      document.removeEventListener('visibilitychange', handleBackground);
      window.removeEventListener('blur', handleBlur);
    };
  }, [state.phase, state.cardViewState, sync]);

  const setRoleQuantity = useCallback(
    (roleId: string, quantity: number) => {
      serviceRef.current!.setRoleQuantity(roleId, quantity);
      setValidationError(null);
      sync();
    },
    [sync],
  );

  const adjustRoleQuantity = useCallback(
    (roleId: string, delta: number) => {
      serviceRef.current!.adjustRoleQuantity(roleId, delta);
      setValidationError(null);
      sync();
    },
    [sync],
  );

  const clearSelections = useCallback(() => {
    serviceRef.current!.clearSelections();
    setValidationError(null);
    sync();
  }, [sync]);

  const startDealing = useCallback((): ValidationResult => {
    const result = serviceRef.current!.startDealing();
    setValidationError(result.valid ? null : (result.errors[0] ?? 'Bộ bài không hợp lệ.'));
    sync();
    return result;
  }, [sync]);

  const revealCard = useCallback(() => {
    if (serviceRef.current!.revealCard()) {
      sync();
    }
  }, [sync]);

  const hideCard = useCallback(() => {
    if (serviceRef.current!.hideCard()) {
      sync();
    }
  }, [sync]);

  const openQr = useCallback(() => {
    if (serviceRef.current!.openQr()) {
      sync();
    }
  }, [sync]);

  const closeQr = useCallback(() => {
    if (serviceRef.current!.closeQr()) {
      sync();
    }
  }, [sync]);

  const previousPlayer = useCallback(() => {
    if (serviceRef.current!.previousPlayer()) {
      sync();
    }
  }, [sync]);

  const nextPlayer = useCallback(() => {
    if (serviceRef.current!.nextPlayer()) {
      sync();
    }
  }, [sync]);

  const resetToSetup = useCallback(() => {
    serviceRef.current!.resetToSetup();
    setValidationError(null);
    sync();
  }, [sync]);

  const startNewDeal = useCallback((): ValidationResult => {
    const result = serviceRef.current!.startNewDeal();
    setValidationError(result.valid ? null : (result.errors[0] ?? 'Bộ bài không hợp lệ.'));
    sync();
    return result;
  }, [sync]);

  return {
    state,
    offlineQrEnabled,
    setOfflineQrEnabled,
    validationError,
    setRoleQuantity,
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
  };
}
