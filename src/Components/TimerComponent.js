import React, { useState } from 'react'
import Countdown from 'react-countdown'

const renderer = ({ minutes, seconds, completed }) => {
    if (completed) {
        return <span>0:0</span>
    } else {
        return (
            <span>{minutes}:{seconds}</span>
        )
    }
}

function TimerComponent(props) { {/*Receiving the countdown time user inputed*/}
    const timeS = props.timeS
    const timeMs = timeS * 1000

    return (
        <Countdown date={Date.now() + timeMs} renderer={renderer} />
    )
}

export default TimerComponent