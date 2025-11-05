import { useState } from "react";

function UserComponent({name, children}) {
    const [showName, setShowName] = useState(true);
    console.log(children)
    const username = "John"
    function opr(a,b,sym) {
        if (sym == "+") {
            return a+b;
        } else if (sym == "-") {
            return a-b;
        } else {
            return a*b
        }
    }
    const userObject = {
        name: "Peter",
        age: 20
    }
   
    return (
        <>
            <h1>Name from props: {name}</h1>
            <h2 className="active">{children}</h2>
            {showName ? (<>
                <h1>{userObject.name}</h1>
                
            </>) : null}
            <button onClick={() => {setShowName(!showName)}}>show name</button>
            <h1>This is user component. <font color="brown"> {username}  {10+10} </font></h1>
            <h2>from here = {opr(10,20)}</h2>
            <h2>{userObject.name}</h2>
            <h2>{userObject['age']}</h2>
            {showName}
            <button onClick={() => {setShowName(name)}}>show name from prop</button>
            
        </>
    )
}

function Profile() {
    const [counter, setCounter] = useState(0);

    function clickHandler() {
        return <>
            <p>click handler </p>
            {alert("hello")}
        </>
    }
    function updateCounter() {
        setCounter(counter+1)
    }
    return (
        <>
            <h1>This is profile component.</h1>
            <button onClick={() => {clickHandler()}}>click</button>
            <br/>
            <br/>
            <br/>
            <h2>{counter}</h2>
            <button onClick={() => {updateCounter()}}>+</button>
             <br/>
            <br/>
            <button onClick={() => {setCounter(counter-1)}}>-</button>

        </>
    )
}

function Settings() {
    return (
        <>
            <h1>This is Setting component.</h1>
        </>
    )
}

export default UserComponent

export {Profile, Settings}