"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ItineraryActivity,
  SavedItem,
  TravelStyle,
  TripPlan,
} from "@/types/travel";

export interface BookingDraft {
  optionType: "tour" | "hotel";
  slug: string;
  title: string;
  destinationName: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  rooms: number;
  unitPriceUsd: number;
  durationOrNights: number;
  optionalAddons: { id: string; name: string; priceUsd: number }[];
  contactName?: string;
  contactEmail?: string;
  notes?: string;
  previewReference?: string;
}

interface TravelStoreState {
  savedItems: SavedItem[];
  trips: TripPlan[];
  activeTripId: string;
  bookingDraft: BookingDraft | null;

  toggleSaveItem: (item: Omit<SavedItem, "savedAt">) => void;
  isSaved: (id: string) => boolean;
  removeSavedItem: (id: string) => void;

  createTrip: (input: {
    name: string;
    destinationSlug: string;
    destinationName: string;
    startDate: string;
    endDate: string;
    travelers: number;
    travelStyle: TravelStyle;
    budgetUsd: number;
  }) => string;
  setActiveTrip: (id: string) => void;
  updateTripMeta: (
    id: string,
    patch: Partial<
      Pick<
        TripPlan,
        | "name"
        | "destinationSlug"
        | "destinationName"
        | "startDate"
        | "endDate"
        | "travelers"
        | "travelStyle"
        | "budgetUsd"
        | "transportAllowanceCents"
        | "miscAllowanceCents"
      >
    >
  ) => void;
  duplicateTrip: (id: string) => void;
  deleteTrip: (id: string) => void;
  resetPlanner: () => void;

  addActivityToTrip: (
    tripId: string,
    activity: Omit<ItineraryActivity, "id">
  ) => void;
  removeActivityFromTrip: (tripId: string, activityId: string) => void;
  moveActivityDay: (
    tripId: string,
    activityId: string,
    targetDay: number
  ) => void;
  reorderActivity: (
    tripId: string,
    activityId: string,
    direction: "up" | "down"
  ) => void;

  setBookingDraft: (draft: BookingDraft | null) => void;
}

const defaultTrip: TripPlan = {
  id: "trip-santorini-sample",
  name: "Aegean & Caldera Escape",
  destinationSlug: "santorini-greece",
  destinationName: "Santorini, Greece",
  startDate: "2026-06-12",
  endDate: "2026-06-17",
  travelers: 2,
  travelStyle: "Beach",
  budgetUsd: 3500,
  transportAllowanceCents: 18000,
  miscAllowanceCents: 25000,
  updatedAt: "2026-05-01T10:00:00.000Z",
  activities: [
    {
      id: "act-1",
      title: "Santorini & the Aegean (6-Day Package)",
      category: "tour",
      dayNumber: 1,
      timeSlot: "14:00",
      costCents: 238000,
      notes: "2 travelers × $1,190 illustrative package rate",
    },
    {
      id: "act-2",
      title: "Fira to Oia Scenic Caldera Walk",
      category: "experience",
      dayNumber: 2,
      timeSlot: "09:00",
      costCents: 0,
      includedInPackage: true,
      notes: "Included in package itinerary",
    },
    {
      id: "act-3",
      title: "Aegean Caldera Sunset Sail",
      category: "experience",
      dayNumber: 3,
      timeSlot: "15:30",
      costCents: 29000,
      notes: "Optional catamaran upgrade for 2 travelers",
    },
  ],
};

export const useTravelStore = create<TravelStoreState>()(
  persist(
    (set, get) => ({
      savedItems: [],
      trips: [defaultTrip],
      activeTripId: defaultTrip.id,
      bookingDraft: null,

      toggleSaveItem: (item) => {
        const exists = get().savedItems.some((s) => s.id === item.id);
        if (exists) {
          set((state) => ({
            savedItems: state.savedItems.filter((s) => s.id !== item.id),
          }));
        } else {
          set((state) => ({
            savedItems: [
              { ...item, savedAt: new Date().toISOString() },
              ...state.savedItems,
            ],
          }));
        }
      },

      isSaved: (id) => get().savedItems.some((s) => s.id === id),

      removeSavedItem: (id) =>
        set((state) => ({
          savedItems: state.savedItems.filter((s) => s.id !== id),
        })),

      createTrip: (input) => {
        const id = `trip-${Date.now()}`;
        const newTrip: TripPlan = {
          id,
          ...input,
          activities: [],
          transportAllowanceCents: 15000,
          miscAllowanceCents: 20000,
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          trips: [newTrip, ...state.trips],
          activeTripId: id,
        }));
        return id;
      },

      setActiveTrip: (id) => set({ activeTripId: id }),

      updateTripMeta: (id, patch) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === id
              ? { ...t, ...patch, updatedAt: new Date().toISOString() }
              : t
          ),
        })),

      duplicateTrip: (id) => {
        const source = get().trips.find((t) => t.id === id);
        if (!source) return;
        const copyId = `trip-${Date.now()}`;
        const copy: TripPlan = {
          ...source,
          id: copyId,
          name: `${source.name} (Copy)`,
          activities: source.activities.map((a, idx) => ({
            ...a,
            id: `act-${Date.now()}-${idx}`,
          })),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          trips: [copy, ...state.trips],
          activeTripId: copyId,
        }));
      },

      deleteTrip: (id) =>
        set((state) => {
          const remaining = state.trips.filter((t) => t.id !== id);
          if (remaining.length === 0) {
            return { trips: [defaultTrip], activeTripId: defaultTrip.id };
          }
          return {
            trips: remaining,
            activeTripId:
              state.activeTripId === id ? remaining[0].id : state.activeTripId,
          };
        }),

      resetPlanner: () =>
        set({
          trips: [defaultTrip],
          activeTripId: defaultTrip.id,
        }),

      addActivityToTrip: (tripId, activity) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === tripId
              ? {
                  ...t,
                  activities: [
                    ...t.activities,
                    { ...activity, id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        })),

      removeActivityFromTrip: (tripId, activityId) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === tripId
              ? {
                  ...t,
                  activities: t.activities.filter((a) => a.id !== activityId),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        })),

      moveActivityDay: (tripId, activityId, targetDay) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === tripId
              ? {
                  ...t,
                  activities: t.activities.map((a) =>
                    a.id === activityId ? { ...a, dayNumber: targetDay } : a
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        })),

      reorderActivity: (tripId, activityId, direction) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            const list = [...t.activities];
            const idx = list.findIndex((a) => a.id === activityId);
            if (idx === -1) return t;
            const swapIdx = direction === "up" ? idx - 1 : idx + 1;
            if (swapIdx < 0 || swapIdx >= list.length) return t;
            [list[idx], list[swapIdx]] = [list[swapIdx], list[idx]];
            return {
              ...t,
              activities: list,
              updatedAt: new Date().toISOString(),
            };
          }),
        })),

      setBookingDraft: (draft) => set({ bookingDraft: draft }),
    }),
    {
      name: "vayora-travel-storage",
    }
  )
);
