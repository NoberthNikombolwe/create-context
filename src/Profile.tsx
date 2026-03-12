import { createContext } from "react";

type ProfileContextDetails = {
  role: string;
  tribe: string;
  clan: string;
  x: string;
};

export const ProfileContext = createContext<ProfileContextDetails>(null!);
