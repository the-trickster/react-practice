import { useEffect, useRef, useState } from "react";

export default function TestComponent({handleClickFromParent}) {
    const childData = {
        name:"admin",
        pass:"admin123"
    }
    const [counter, setCounter] = useState(0)

      const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(" Counter is running ", counter);
    }, [counter])

   

      const nameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hello, ${nameRef.current.value}!`);
  };


    return (
        <>
            <h2>This is the test component!!</h2>

            <h2>Time: {count}s</h2>
            <br/><br/>

            <button onClick={() => {handleClickFromParent(childData)}} >Click the button to pass data to parent. </button>
            {/* This is making a callback to the function to the parent */}
            <br/><br/>
            <button onClick={() => {setCounter(counter+1)}} >Counter useEffect. </button>


        <form onSubmit={handleSubmit}>
            <input type="text" ref={nameRef} placeholder="Enter your name" />
            <button type="submit">Submit</button>
            </form>

        </>
    );
}

