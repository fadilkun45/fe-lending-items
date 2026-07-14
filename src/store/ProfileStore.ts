import { create } from "zustand"
import type { userData } from "../interface/auth"
import { currentUser } from "../data/dummy"

interface ProfileState {
    profile: userData | null
    setProfile: (profile: userData | null) => void
    clearProfile: () => void
}

const profileStore = create<ProfileState>((set) => ({
    profile: currentUser,
    setProfile: (profile) => set({ profile }),
    clearProfile: () => set({ profile: null }),
}))

export default profileStore
