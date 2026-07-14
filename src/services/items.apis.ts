import Apis from "../utils/Apis"
import type { getItem, itemData } from "../interface/item"

const ItemsServices = {
    getItems: function (params: string = "") {
        return Apis.Get(`/api/items${params}`).then((res) => {
            return res as getItem
        })
    },
    getItem: function (params: string = "") {
        return Apis.Get(`/api/items${params}`).then((res) => {
            return res.data as itemData
        })
    },
}

export default ItemsServices
