import {ADD_TO_CART} from './const'
import {REMOVE_TO_CART} from './const'
import {GET_USERS_LIST} from './const'

export function addtocart(item){
    return{
        type:ADD_TO_CART,
        data:item
    }
}

export function removetocart(item){
    return{
        type:REMOVE_TO_CART,
        data:item
    }
}

export function getuserslist(){
    return{
        type:GET_USERS_LIST,
 
    }
}