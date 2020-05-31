function boulderCounter(state = 5, action) {
    switch (action.type) {
        case 'INCREMENT_BOULDER':
            if (state < 15) { return state + 1 } else { return state }
        case 'DECREMENT_BOULDER':
            if (state > 1) { return state - 1 } else { return state }
        default:
            return state
    }
}

export default boulderCounter