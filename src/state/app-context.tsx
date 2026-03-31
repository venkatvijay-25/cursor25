import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useReducer, useState } from 'react';

import { initialState, stations, vehicles } from '@/src/data/mock';
import { ActiveSession, AppState, Reservation, SessionRecord, SupportTicket } from '@/src/types/app';

const STORAGE_KEY = 'voltflow-atelier-state-v1';

type Action =
  | { type: 'hydrate'; payload: AppState }
  | { type: 'selectVehicle'; payload: string }
  | { type: 'selectStation'; payload: string }
  | { type: 'createReservation'; payload: Reservation }
  | { type: 'clearReservation' }
  | { type: 'startSession'; payload: ActiveSession }
  | { type: 'endSession'; payload: SessionRecord }
  | { type: 'feedback'; payload: number }
  | { type: 'support'; payload: SupportTicket }
  | { type: 'retryFailedPayment'; payload: string };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'selectVehicle':
      return { ...state, selectedVehicleId: action.payload };
    case 'selectStation':
      return { ...state, selectedStationId: action.payload };
    case 'createReservation':
      return {
        ...state,
        selectedStationId: action.payload.stationId,
        reservation: action.payload,
      };
    case 'clearReservation':
      return { ...state, reservation: null };
    case 'startSession':
      return {
        ...state,
        activeSession: action.payload,
        reservation: null,
      };
    case 'endSession':
      return {
        ...state,
        activeSession: null,
        sessionHistory: [action.payload, ...state.sessionHistory],
      };
    case 'feedback':
      return { ...state, feedbackRating: action.payload };
    case 'support':
      return {
        ...state,
        supportTickets: [action.payload, ...state.supportTickets],
      };
    case 'retryFailedPayment':
      return {
        ...state,
        sessionHistory: state.sessionHistory.map((session) =>
          session.id === action.payload
            ? { ...session, status: 'Refund pending', refundEta: 'Refund ETA 7 min' }
            : session
        ),
      };
    default:
      return state;
  }
}

type AppContextValue = {
  hydrated: boolean;
  state: AppState;
  vehicles: typeof vehicles;
  stations: typeof stations;
  selectedVehicle: (typeof vehicles)[number];
  selectedStation: (typeof stations)[number];
  primaryStop: (typeof stations)[number];
  backupStop: (typeof stations)[number];
  actions: {
    selectVehicle: (vehicleId: string) => void;
    selectStation: (stationId: string) => void;
    createReservation: (stationId?: string) => void;
    clearReservation: () => void;
    startSession: (bayLabel?: string) => void;
    switchBayAndStart: () => void;
    endSession: () => void;
    setFeedback: (rating: number) => void;
    openSupportTicket: (title: string, summary: string) => void;
    retryFailedPayment: (sessionId: string) => void;
  };
};

const AppContext = createContext<AppContextValue | null>(null);

function buildReservation(stationId: string): Reservation {
  const station = stations.find((item) => item.id === stationId) ?? stations[0];
  return {
    id: `reservation-${station.id}`,
    stationId,
    bayLabel: station.bayLabel,
    slotLabel: '6:15 PM - 6:35 PM',
    validUntil: 'Valid until 6:27 PM',
    countdownMinutes: 12,
    qrCodeLabel: `QR * ${station.id.toUpperCase()}`,
  };
}

function buildActiveSession(stationId: string, bayLabel?: string): ActiveSession {
  const station = stations.find((item) => item.id === stationId) ?? stations[0];
  return {
    stationId,
    bayLabel: bayLabel ?? station.bayLabel,
    elapsedMinutes: 18,
    socStart: 32,
    socNow: 71,
    targetSoc: 84,
    powerKw: 47,
    costInr: 312.4,
    progress: 0.71,
  };
}

function buildCompletedSession(stationId: string, session: ActiveSession | null): SessionRecord {
  return {
    id: `session-${Date.now()}`,
    stationId,
    dateLabel: 'Just now',
    energyKwh: 34.2,
    totalInr: session ? Math.max(session.costInr, 482.4) : 482.4,
    durationMinutes: session ? session.elapsedMinutes + 24 : 42,
    status: 'Completed',
    invoiceId: `VF-${Math.floor(100000 + Math.random() * 900000)}`,
  };
}

function buildSupportTicket(title: string, summary: string): SupportTicket {
  return {
    id: `ticket-${Date.now()}`,
    title,
    summary,
    status: 'Open',
    etaLabel: 'Live agent in 2 min',
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function hydrateState() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && stored) {
          dispatch({ type: 'hydrate', payload: JSON.parse(stored) as AppState });
        }
      } catch {
        // Fallback to seeded local state if persistence is unavailable.
      } finally {
        if (!cancelled) {
          setHydrated(true);
        }
      }
    }

    hydrateState();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {
      // Ignore persistence errors on first-run web previews.
    });
  }, [hydrated, state]);

  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === state.selectedVehicleId) ?? vehicles[0];
  const selectedStation = stations.find((station) => station.id === state.selectedStationId) ?? stations[0];
  const primaryStop =
    stations.find((station) => station.id === state.routePlan.primaryStopId) ?? stations[0];
  const backupStop =
    stations.find((station) => station.id === state.routePlan.backupStopId) ?? stations[1];

  const value: AppContextValue = {
    hydrated,
    state,
    vehicles,
    stations,
    selectedVehicle,
    selectedStation,
    primaryStop,
    backupStop,
    actions: {
      selectVehicle(vehicleId) {
        dispatch({ type: 'selectVehicle', payload: vehicleId });
      },
      selectStation(stationId) {
        dispatch({ type: 'selectStation', payload: stationId });
      },
      createReservation(stationId) {
        dispatch({
          type: 'createReservation',
          payload: buildReservation(stationId ?? state.selectedStationId),
        });
      },
      clearReservation() {
        dispatch({ type: 'clearReservation' });
      },
      startSession(bayLabel) {
        dispatch({
          type: 'startSession',
          payload: buildActiveSession(state.selectedStationId, bayLabel),
        });
      },
      switchBayAndStart() {
        dispatch({
          type: 'startSession',
          payload: buildActiveSession(state.selectedStationId, 'Bay 05'),
        });
      },
      endSession() {
        dispatch({
          type: 'endSession',
          payload: buildCompletedSession(state.selectedStationId, state.activeSession),
        });
      },
      setFeedback(rating) {
        dispatch({ type: 'feedback', payload: rating });
      },
      openSupportTicket(title, summary) {
        dispatch({ type: 'support', payload: buildSupportTicket(title, summary) });
      },
      retryFailedPayment(sessionId) {
        dispatch({ type: 'retryFailedPayment', payload: sessionId });
      },
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useAppState must be used inside AppProvider.');
  }
  return value;
}
