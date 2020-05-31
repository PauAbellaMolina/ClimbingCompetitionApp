import redux, { createStore, combineReducers } from "redux"
import boulderCounter from "./Reducers/FormsPage/boulderCounter"
import timeCounter from "./Reducers/FormsPage/timeCounter"
import restCounter from "./Reducers/FormsPage/restCounter"
import goButton from "./Reducers/FormsPage/goButton"
import currentStatus from "./Reducers/FormsPage/currentStatus"

const allReducers = combineReducers({
    boulderCounter,
    timeCounter,
    restCounter,
    goButton,
    currentStatus
})

const store = createStore(allReducers)
export default store