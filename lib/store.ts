import { create } from "zustand";
import { persist } from "zustand/middleware";
import { USERS, CONVERSATIONS, User, Conversation } from "@/data/mockUsers";

interface AppState {
  swipeQueue: User[];
  likedUsers: User[];
  matches: User[];
  conversations: Conversation[];
  matchedUser: User | null;

  likeUser: (user: User) => void;
  dislikeUser: (user: User) => void;
  dismissMatchModal: () => void;
  resetApp: () => void;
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
      }),
    }
  )
);
