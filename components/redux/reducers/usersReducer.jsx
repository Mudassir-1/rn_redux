import { SET_USERS_DATA } from '../const'

const initialstate = []
export const usersReducer = (state = initialstate, action) => {
    switch (action.type) {
        case SET_USERS_DATA:
            return action.data

        default:
            return state
    }
}

