import React from 'react'
import { useSelector, useDispatch } from "react-redux"
import { incrementBoulder, decrementBoulder, incrementTime, decrementTime, incrementRest, decrementRest, goButtonClick } from "../Redux/Actions/FormsPage"
import '../Styles/FormsPage.css'
import { FaMinus } from 'react-icons/fa'
import { FaPlus } from 'react-icons/fa'

function FormsPage() {
    const state = useSelector(state => state)
    const dispatch = useDispatch()

    return (
        <div className="divForm">
            <form>
                <div className="container">
                    <p>Boulders</p>
                    <div className="inputContainer">
                        <FaMinus onClick={() => dispatch(decrementBoulder())} />
                        <input type="number" value={state.boulderCounter} readOnly />
                        <FaPlus onClick={() => dispatch(incrementBoulder())} />
                    </div>
                </div>
                <div className="container">
                    <p>Time</p>
                    <div className="inputContainer">
                        <FaMinus onClick={() => dispatch(decrementTime())} />
                        <input type="number" value={Math.trunc(state.timeCounter/60)} readOnly />
                        :
                        <input type="number" value={state.timeCounter % 60} readOnly />
                        <FaPlus onClick={() => dispatch(incrementTime())} />
                    </div>
                </div>
                <div className="container">
                    <p>Rest</p>
                    <div className="inputContainer">
                        <FaMinus onClick={() => dispatch(decrementRest())} />
                        <input type="number" value={Math.trunc(state.restCounter/60)} readOnly />
                        :
                        <input type="number" value={state.restCounter % 60} readOnly />
                        <FaPlus onClick={() => dispatch(incrementRest())} />
                    </div>
                </div>
            </form>
            <button onClick={() => dispatch(goButtonClick())}>Go</button>
        </div>
    )
}

export default FormsPage