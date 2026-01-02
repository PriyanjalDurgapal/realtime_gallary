import { create } from "zustand";

const names = ["Alex", "Sam", "Chris", "Jordan", "Taylor"];
const colors = ["red", "blue", "green", "purple", "pink", "indigo", "yellow", "teal"];

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const useUserStore = create((set) => ({
  user: {
    name: randomItem(names) + Math.floor(Math.random() * 1000),
    color: randomItem(colors),
  },
  setUser: (user) => set({ user }),
}));
