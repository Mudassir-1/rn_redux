import {configureStore} from '@reduxjs/toolkit'
import rootreducer from './rootreducer'
import createSagaMiddleware from 'redux-saga'
import sagadata from './saga'

const sagaMiddleware = createSagaMiddleware()
const store =  configureStore({
     reducer : rootreducer,
     middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(sagaMiddleware)
})

sagaMiddleware.run(sagadata)
export default store;



// (getDefaultMiddleware) => [
//         ...getDefaultMiddleware({ thunk: false }),
//         sagamiddleware
//     ]