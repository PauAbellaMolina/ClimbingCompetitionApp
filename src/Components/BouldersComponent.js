import React, { useState } from 'react'
import '../Styles/BouldersComponent.css'

function SingleBoulder(props) { {/*Receiving every boulders number (like an index)*/}
    
    return (
        <div className="divBoulder">
            <div>B{props.indexNum}</div>
            <button>Top</button>
            <button>Zone</button>
        </div>
    )
}

function BouldersComponent(props) { {/*Receiving how many boulder problems the user inputed*/}
    const numBoulders = props.numBoulders
    let allBoulders = []
    let i=0

    for (i=0; i < numBoulders; i++) {
        allBoulders.push(<SingleBoulder indexNum={i+1} />)
    }

    return (
        <div>{ allBoulders }</div>
    )
}

export default BouldersComponent