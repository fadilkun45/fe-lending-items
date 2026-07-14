import Apis from "../utils/Apis"
import { cookies } from "../utils/cookies"
import type { getLogin, postLogin, postRegister, userData } from "../interface/auth"

const UsersServices = {
    login: function (body: postLogin) {
        return Apis.Post("/api/users/login", body, { skipAuth: true }).then(({ data }) => {
            const result = data as getLogin


            if (result.token) {
                cookies.saveCookie(import.meta.env.VITE_APP_BEARER_TOKEN_KEY, result.token)
            }

            return result
        })
    },
    register: function (body: postRegister) {
        return Apis.Post("/api/users/register", body, { skipAuth: true }).then(({ data }) => {
            return data as userData
        })
    },
    getMe: function () {
        return Apis.Get("/api/users/me").then(({ data }) => {
            return data as userData
        })
    },
}

export default UsersServices
