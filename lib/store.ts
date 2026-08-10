import { create } from "zustand";
import { persist } from "zustand/middleware";
import { USERS, CONVERSATIONS, User, Conversation } from "@/data/mockUsers";

interface AppState {
  swipeQueue: User[];
  likedUsers: User[];
  matches: User[];
  conversations: Conversation[];
  matchedUser: User | null;

  // Premium & Payment State
  isPremium: boolean;
  activePlan: string | null;
  isPaymentModalOpen: boolean;
  selectedPlanForCheckout: string | null;

  likeUser: (user: User) => void;
  dislikeUser: (user: User) => void;
  dismissMatchModal: () => void;
  resetApp: () => void;

  // Payment Actions
  openPaymentModal: (plan?: string) => void;
  closePaymentModal: () => void;
  activatePlan: (planName: string) => void;
}

const buildInitialState = () => {
  const preMatchedIds = ["u1", "u3"];
  const matches = USERS.filter((u) => preMatchedIds.includes(u.id));
  const conversations = CONVERSATIONS.filter((c) => preMatchedIds.includes(c.userId));
  const queue = USERS.filter((u) => !preMatchedIds.includes(u.id));
  return { matches, conversations, queue };
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...(() => {
        const { matches, conversations, queue } = buildInitialState();
        return {
          swipeQueue: queue,
          likedUsers: [] as User[],
          matches,
          conversations,
          matchedUser: null as User | null,
          isPremium: false,
          activePlan: null as string | null,
          isPaymentModalOpen: false,
          selectedPlanForCheckout: null as string | null,
        };
      })(),

      likeUser: (user: User) => {
        const { swipeQueue, matches, conversations } = get();
        const newQueue = swipeQueue.filter((u) => u.id !== user.id);
        const newLiked = [...get().likedUsers, user];

        if (user.willMatch) {
          const newMatches = [...matches, user];
          const existingConvo = CONVERSATIONS.find((c) => c.userId === user.id);
          const newConvos = existingConvo ? [...conversations, existingConvo] : conversations;
          set({
            swipeQueue: newQueue,
            likedUsers: newLiked,
            matches: newMatches,
            conversations: newConvos,
            matchedUser: user,
          });
        } else {
          set({ swipeQueue: newQueue, likedUsers: newLiked });
        }
      },

      dislikeUser: (user: User) => {
        set((state) => ({
          swipeQueue: state.swipeQueue.filter((u) => u.id !== user.id),
        }));
      },

      dismissMatchModal: () => set({ matchedUser: null }),

      resetApp: () => {
        const { matches, conversations, queue } = buildInitialState();
        set({
          swipeQueue: queue,
          likedUsers: [],
          matches,
          conversations,
          matchedUser: null,
          isPremium: false,
          activePlan: null,
          isPaymentModalOpen: false,
          selectedPlanForCheckout: null,
        });
      },

      openPaymentModal: (plan = "Spark Premium") => {
        set({
          isPaymentModalOpen: true,
          selectedPlanForCheckout: plan,
        });
      },

      closePaymentModal: () => {
        set({ isPaymentModalOpen: false, selectedPlanForCheckout: null });
      },

      activatePlan: (planName: string) => {
        set({
          isPremium: true,
          activePlan: planName,
          isPaymentModalOpen: false,
          selectedPlanForCheckout: null,
        });
      },
    }),
    {
      name: "dating-app-storage",
      partialize: (state) => ({
        swipeQueue: state.swipeQueue,
        likedUsers: state.likedUsers,
        matches: state.matches,
        conversations: state.conversations,
        isPremium: state.isPremium,
        activePlan: state.activePlan,
      }),
    }
  )
);
