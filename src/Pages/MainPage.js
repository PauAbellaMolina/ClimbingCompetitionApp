import React from 'react'
import '../Styles/MainPage.css'
import TimerComponent from '../Components/TimerComponent'
import BouldersComponent from '../Components/BouldersComponent'

function TopComponent() {
    
    return (
        // <span>Score: </span>
        <TimerComponent />
    )
}

function BottomComponent() {
    return (
        <button className="bottomBttn">Scores</button>
        // <button className="bottomBttn">Repeat</button>
    )
}

function MainPage() {

    return (
        <div className="divMain">
            <div className="topComponent">
                <TopComponent />
            </div>
            <div className="bouldersComponent">
                <BouldersComponent />
            </div>
            <BottomComponent />
        </div>
    )
}

export default MainPage