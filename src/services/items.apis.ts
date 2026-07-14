import Apis from "../utils/Apis"

const ItemsServices = {
    getItems: function (params: string = "") {
        return Apis.Get(`/api/items${params}`)
    },
}

export default ItemsServices
