import React, { useState } from 'react'
import '../Styles/FormsPage.css'
import { FaMinus } from 'react-icons/fa'
import { FaPlus } from 'react-icons/fa'

function FormsPage() {

    return (
        <div className="divForm">
            <form>
                <div className="container">
                    <p>Boulders</p>
                    <div className="inputContainer">
                        <FaMinus />
                        <input type="number" />
                        <FaPlus />
                    </div>
                </div>
                <div className="container">
                    <p>Time</p>
                    <div className="inputContainer">
                        <FaMinus />
                        <input type="number" />
                        <FaPlus />
                    </div>
                </div>
                <button>test</button>
            </form>
        </div>
    )
}

export default FormsPage