import React from 'react'
import { useSelector } from "react-redux"
import FormsPage from './FormsPage'
import MainPage from './MainPage'

function PageHandler() {
    const state = useSelector(state => state)

    if (!state.goButton) {
        return (
            <FormsPage />
        )
    } else {
        return (
            <MainPage state={state} />
        )
    }
}

export default PageHandler