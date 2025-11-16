import {takeEvery,put} from 'redux-saga/effects'
import { GET_USERS_LIST, SET_USERS_DATA } from './const'


function* apiusers(){
    try {
        // const url = "https://jsonplaceholder.typicode.com/posts/"
        const url = "https://jsonplaceholder.typicode.com/comments"
        let response = yield fetch(url)
        let data = yield response.json() 
        yield put({type:SET_USERS_DATA, data: data})
    } catch (error) {
        console.log("Error fetching users:", error)
    }
}

function* sagadata(){
    yield takeEvery(GET_USERS_LIST,apiusers)
}

export default sagadata