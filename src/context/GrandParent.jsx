import React, { useContext, useState } from 'react'
import Parent from './Parent'
import { ThemeContext } from './CreateContext'
import { useDispatch, useSelector } from 'react-redux';

function GrandParent() {

    const [theme, setTheme] = useState(useContext(ThemeContext)); // setting up the default context value
    function handleOnChange(e) {
        setTheme(e.target.value)
    }

    const selector = useSelector(state => state.count)
    const dispatch = useDispatch();


    const increment = () => {
        dispatch({type:"increment"})
    }

    const decrement = () => {
        selector > 0 ? dispatch({type: "decrement"}) : 0
    }
  return (

    <div>
        using context API <br/>
        GrandParent <br/><br/>
        <select onChange={handleOnChange}>
            <option value={""}>Select Value</option>
            <option value={"Earth"}>Earth</option>
            <option value={"Water"}>Water</option>
            <option value={"Air"}>Air</option>
            <option value={"Fire"}>Fire</option>
        </select>
        <ThemeContext.Provider value={theme}>
            <Parent />

        </ThemeContext.Provider>

using redux <br/><br/>

    <button onClick={increment}>increment </button>
<br></br>
{selector}
<br></br>

<button onClick={decrement}>decrement</button>

    </div>
  )
}

export default GrandParent