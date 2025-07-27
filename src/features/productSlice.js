import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    latestJob: [],
    categoryList: [],
    colorList: [],
    sizeList: [],
    brandList: [
        { id: 1, name: "Adidas", value: "adidas", isChecked: false, },
        { id: 2, name: "Balenciaga", value: "balenciaga", isChecked: false, },
        { id: 3, name: "Balmain", value: "balmain", isChecked: false, },
        { id: 4, name: "Burberry", value: "burberry", isChecked: false, },
        { id: 5, name: "Chloe", value: "chloe", isChecked: false, }
    ]
}

export const jobSlice = createSlice({
    name: "job",
    initialState,
    reducers: {
        addColorList: (state, {payload}) => {
            if (state.colorList.length === 0) {
                state.colorList = payload.map((color) => ({id: color.id, name: color.label, value: color.id, isChecked: false}));
            }
        },
        addSizeList: (state, {payload}) => {
            if (state.sizeList.length === 0) {
                state.sizeList = payload.map((size) => ({id: size.id, name: size.label, value: size.id, isChecked: false}));
            }
        },
        addCategoryList: (state, {payload}) => {
            if (state.categoryList.length === 0) {
                state.categoryList = payload.map((category) => ({id: category.id, name: category.title, value: category.id, isChecked: false}));
            }
        },
        clearCategoryToggle: (state) => {
            state?.categoryList?.map((item) => {
                item.isChecked = false
                return {
                    ...item,
                }
            })
        },
        categoryCheck: (state, { payload }) => {
            state?.categoryList?.map((item) => {
                if (item.id === payload) {
                    if (item.isChecked) {
                        item.isChecked = false
                    } else {
                        item.isChecked = true
                    }
                }
                return {
                    ...item,
                }
            })
        },

        clearColorToggle: (state) => {
            state?.colorList?.map((item) => {
                item.isChecked = false
                return {
                    ...item,
                }
            })
        },
        colorCheck: (state, { payload }) => {
            state?.colorList?.map((item) => {
                if (item.id === payload) {
                    if (item.isChecked) {
                        item.isChecked = false
                    } else {
                        item.isChecked = true
                    }
                }
                return {
                    ...item,
                }
            })
        },
        sizeCheck: (state, { payload }) => {
            state?.sizeList?.map((item) => {
                if (item.id === payload) {
                    if (item.isChecked) {
                        item.isChecked = false
                    } else {
                        item.isChecked = true
                    }
                }
                return {
                    ...item,
                }
            })
        },
        clearBrandToggle: (state) => {
            state?.brandList?.map((item) => {
                item.isChecked = false
                return {
                    ...item,
                }
            })
        },
        brandCheck: (state, { payload }) => {
            state?.brandList?.map((item) => {
                if (item.id === payload) {
                    if (item.isChecked) {
                        item.isChecked = false
                    } else {
                        item.isChecked = true
                    }
                }
                return {
                    ...item,
                }
            })
        },

    },
})

export const {
    addColorList,
    addSizeList,
    addCategoryList,
    clearCategoryToggle,
    categoryCheck,
    clearColorToggle,
    colorCheck,
    sizeCheck,
    clearBrandToggle,
    brandCheck,
} = jobSlice.actions
export default jobSlice.reducer
