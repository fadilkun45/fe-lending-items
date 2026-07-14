import CryptoJS from "crypto-js"

const SECRET_KEY = import.meta.env.VITE_APP_COOKIE_SECRET

const encrypt = (value: string) => CryptoJS.AES.encrypt(value, SECRET_KEY).toString()

const decrypt = (cipher: string) => {
    try {
        const bytes = CryptoJS.AES.decrypt(cipher, SECRET_KEY)
        return bytes.toString(CryptoJS.enc.Utf8)
    } catch {
        return ""
    }
}

export const cookies = {
    getCookie: (name: string): string | undefined => {
        const all = document.cookie
            .split("; ")
            .filter(Boolean)
            .reduce((acc, cookie) => {
                const [key, ...rest] = cookie.split("=")
                acc[key] = decodeURIComponent(rest.join("="))
                return acc
            }, {} as Record<string, string>)

        const raw = all[name]
        if (!raw) return undefined

        const decrypted = decrypt(raw)
        return decrypted || undefined
    },
    saveCookie: (name: string, value: string, days = 7) => {
        const date = new Date()
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
        const expires = "; expires=" + date.toUTCString()

        document.cookie = `${name}=${encodeURIComponent(encrypt(value))}${expires}; path=/;`
    },
    deleteCookie: (name: string) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
    },
}
