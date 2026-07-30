import { create } from "zustand";

export interface ILoadingStore {
  isLoading: boolean;
  showLoading: () => void;
  hideLoading: () => void;
  testLoading: () => void;
}

export const useLoadingStore = create<ILoadingStore>()(
  (set) => ({
    isLoading: false,

    showLoading: () => set({ isLoading: true }),
    hideLoading: () => set({ isLoading: false }),

    testLoading: async () => {
      set({ isLoading: true });

      setTimeout(() => {
        set({ isLoading: false });
      }, 2000);
    },
  }),
);

// 로딩 카운트 만들어서 api 요청을 시작할 때 +1
// 하나의 요청이 종료되었을 때 -1
// 0이 되었을 때 최종적으로 invisible 처리
