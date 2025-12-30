import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

type State = {
  user: { id: AccommodationId; name: string };
  setUser: (user: State['user']) => void;
};

export const useUserStore = create<State>()(
  devtools(
    persist(
      immer((set) => ({
        user: { id: '0' as AccommodationId, name: '' },
        setUser: (user) =>
          set((state) => {
            state.user = user;
          }),
      })),
      { name: 'user-storage' }
    )
  )
);
