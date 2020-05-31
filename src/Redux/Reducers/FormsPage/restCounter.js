function restCounter(state = 5, action) {
    switch (action.type) {
        case 'INCREMENT_REST':
            if (state < 600) { return state + 10 } else { return state }
        case 'DECREMENT_REST':
            if (state > 0) { return state - 10 } else { return state }
        default:
            return state
    }
}

export default restCounter