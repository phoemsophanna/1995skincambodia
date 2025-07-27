import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    shopList: {
        price: {
            min: 0,
            max: 0,
        },
        category: [],
        categorySelect: "",

        color: [],
        colorSelect: "",
        size: [],
        sizeSelect: "",

        brand: [],
        brandSelect: "",
    },
    shopSort: {
        sort: "",
        perPage: {
            start: 0,
            end: 0,
        },
    },
    query: ""
}

export const filterSlice = createSlice({
    name: "filter",
    initialState,
    reducers: {
        addprice: (state, { payload }) => {
            state.shopList.price.min = payload.min
            state.shopList.price.max = payload.max
        },

        addCategory: (state, { payload }) => {
            const isExist = state.shopList.category.includes(payload)
            if (!isExist) {
                state.shopList.category.push(payload)
            } else {
                state.shopList.category = state.shopList.category.filter(
                    (item) => item !== payload
                )
            }
        },
        clearCategory: (state) => {
            state.shopList.category = []
        },

        addColor: (state, { payload }) => {
            const isExist = state.shopList.color.includes(payload)
            if (!isExist) {
                state.shopList.color.push(payload)
            } else {
                state.shopList.color = state.shopList.color.filter(
                    (item) => item !== payload
                )
            }
        },
        clearColor: (state) => {
            state.shopList.color = []
        },

        addSize: (state, { payload }) => {
            const isExist = state.shopList.size.includes(payload)
            if (!isExist) {
                state.shopList.size.push(payload)
            } else {
                state.shopList.size = state.shopList.size.filter(
                    (item) => item !== payload
                )
            }
        },
        clearSize: (state) => {
            state.shopList.size = []
        },

        addBrand: (state, { payload }) => {
            const isExist = state.shopList.brand.includes(payload)
            if (!isExist) {
                state.shopList.brand.push(payload)
            } else {
                state.shopList.brand = state.shopList.brand.filter(
                    (item) => item !== payload
                )
            }
        },
        clearBrand: (state) => {
            state.shopList.brand = []
        },


        addSort: (state, { payload }) => {
            state.shopSort.sort = payload
        },
        addPerPage: (state, { payload }) => {
            state.shopSort.perPage.start = payload.start
            state.shopSort.perPage.end = payload.end
        },
        onSearchingProduct: (state, { payload }) => {
            state.query = payload;
        }
    },
})

export const {
    addprice,
    addCategory,
    clearCategory,

    addColor,
    clearColor,

    addSize,
    clearSize,

    addBrand,
    clearBrand,


    addSort,
    addPerPage,
    onSearchingProduct
} = filterSlice.actions
export default filterSlice.reducer
