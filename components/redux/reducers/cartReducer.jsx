import { ADD_TO_CART, REMOVE_TO_CART } from '../const'

const initialstate = []
export const cartReducer = (state = initialstate, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            return [
                ...state, action.data
            ]

        case REMOVE_TO_CART:
            let result = state.filter((item) => item.name != action.data)
            return [...result]

        default:
            return state
    }
}

