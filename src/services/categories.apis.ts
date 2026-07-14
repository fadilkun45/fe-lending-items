import type { postCreateCategory } from "../interface/category"
import Apis from "../utils/Apis"

const CategoriesServices = {
    getCategories: function (params: string = "") {
        return Apis.Get(`/api/categories${params}`)
    },
    postCategories: function (body: postCreateCategory) {
        return Apis.Post(`/api/categories`, body)
    },
    putCategories: function (id: string, body: postCreateCategory) {
        return Apis.Put(`/api/categories/${id}`, body)
    },
    deleteCategories: function (id: string) {
        return Apis.Delete(`/api/categories/${id}`)
    },
}

export default CategoriesServices
