import { create } from "zustand"
import type { userData } from "../interface/auth"

interface ProfileState {
    profile: userData | null
    setProfile: (profile: userData | null) => void
    clearProfile: () => void
}

const profileStore = create<ProfileState>((set) => ({
    profile: null,
    setProfile: (profile) => set({ profile }),
    clearProfile: () => set({ profile: null }),
}))

export default profileStore
