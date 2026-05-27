import { create } from 'zustand';

interface BookingState {
  step: number;
  date: Date | null;
  timeSlot: string | null;
  guests: { adults: number; children: number; members: number };
  addons: string[];
  setStep: (step: number) => void;
  setDate: (date: Date) => void;
  setTimeSlot: (time: string) => void;
  updateGuests: (type: 'adults' | 'children' | 'members', value: number) => void;
  toggleAddon: (addonId: string) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  step: 1,
  date: null,
  timeSlot: null,
  guests: { adults: 1, children: 0, members: 0 },
  addons: [],
  setStep: (step) => set({ step }),
  setDate: (date) => set({ date, timeSlot: null }),
  setTimeSlot: (timeSlot) => set({ timeSlot }),
  updateGuests: (type, value) => set((state) => ({ 
    guests: { ...state.guests, [type]: Math.max(0, value) } 
  })),
  toggleAddon: (addonId) => set((state) => ({
    addons: state.addons.includes(addonId) 
      ? state.addons.filter(id => id !== addonId)
      : [...state.addons, addonId]
  }))
}));
