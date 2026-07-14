import type { postCreateItem } from "../interface/item"
import Apis from "../utils/Apis"

const ItemsServices = {
    getItems: function (params: string = "") {
        return Apis.Get(`/api/items${params}`)
    },
    getMyItems: function (params: string = '') {
        return Apis.Get(`/api/items/owner${params}`)
    },
    postItems: function (body: postCreateItem) {
        return Apis.Post("/api/items", body)
    },
    putItems: function (id: number, body: postCreateItem) {
        return Apis.Put(`/api/items/${id}`, body)
    },
    deleteItem: function (id: number) {
        return Apis.Put(`/api/items/${id}`,)
    },
}

export default ItemsServices
