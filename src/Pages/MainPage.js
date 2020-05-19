import React, { useState } from 'react'
import '../Styles/MainPage.css'
import TimerComponent from '../Components/TimerComponent'
import BouldersComponent from '../Components/BouldersComponent'

function TopComponent() {
    return (
        // <span>Score: </span>
        <TimerComponent timeS={3} /> /*Instead of passing props, I'll pass the seconds state inputed by the user in the FormsPage*/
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
                <BouldersComponent numBoulders={5} /> {/*Instead of passing props, I'll pass the number of boulders state inputed by the user in the FormsPage*/}
            </div>
            <BottomComponent />
        </div>
    )
}

export default MainPage