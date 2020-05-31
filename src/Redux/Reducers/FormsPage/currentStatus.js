function currentStatus(state = true, action) { //TRUE = climbing / FALSE = rest
    switch (action.type) {
        case 'CHG_CURR_STATUS':
            return !state
        default:
            return state
    }
}

export default currentStatus