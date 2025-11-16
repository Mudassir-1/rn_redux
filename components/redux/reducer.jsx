import { ADD_TO_CART, REMOVE_TO_CART, SET_USERS_DATA } from './const'
const initialstate = []
export const reducer = (state = initialstate, actions) => {

    switch (actions.type) {
        case ADD_TO_CART:
            return [
                ...state, actions.data
            ]

        case REMOVE_TO_CART:
            let result = state.filter((item) => item.name != actions.data)
            return [...result]

        case SET_USERS_DATA:
            return actions.data

        default:
            return state

    }

}