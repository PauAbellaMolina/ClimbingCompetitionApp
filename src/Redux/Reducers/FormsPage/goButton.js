function goButton(state = false, action) {
    switch (action.type) {
        case 'GO':
            return !state
        default:
            return state
    }
}

export default goButton