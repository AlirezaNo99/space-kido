import { create } from 'zustand';


export const useScoreStore = create()(

    (set) => ({
        score: null,
        setScore: (opId) => set({ score: opId }),
        time: null,
        setTime: (t) => set({ time: t }),
        reason: null,
        setReason: (r) => set({ reason: r }),
      reset: () => set({ score: null,reason: null,time: null}),

    })
);