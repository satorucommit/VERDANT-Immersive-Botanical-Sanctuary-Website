import { create } from 'zustand';

interface AudioState {
  isMuted: boolean;
  toggleMute: () => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  isMuted: true, // Default to muted respecting user preferences
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}));
