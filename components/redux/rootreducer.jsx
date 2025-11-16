import {combineReducers} from 'redux'
import {cartReducer} from './reducers/cartReducer'
import {usersReducer} from './reducers/usersReducer'

export default combineReducers({
    cart: cartReducer,
    users: usersReducer
})