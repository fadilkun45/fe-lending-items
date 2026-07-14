import Apis from "../utils/Apis"

const CategoriesServices = {
    getCategories: function (params: string = "") {
        return Apis.Get(`/api/categories${params}`)
    },
}

export default CategoriesServices
