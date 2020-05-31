function timeCounter(state = 3, action) {
    switch (action.type) {
        case 'INCREMENT_TIME':
            if (state < 600) { return state + 10 } else { return state }
        case 'DECREMENT_TIME':
            if (state > 0) { return state - 10 } else { return state }
        default:
            return state
    }
}

export default timeCounter