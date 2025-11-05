import React, { useActionState, useState } from "react";
import { useNavigate } from "react-router";

function AddUserApiComponent() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  const [nameErr, setNameErr] = useState(false);
  const [cityErr, setCityErr] = useState(false);

  const navigate = useNavigate();

  async function createUser() {
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ name, city }),
    });
    console.log(" before json ", response);
    response = await response.json();
    console.log(" after await => ", response);
    navigate("/apilist");
  }

  function handleValidation(prevData, curreData) {
    console.log(" prevData ", prevData)
    let name = curreData.get("name");
    let city = curreData.get("city");

    if (name.length > 5 ) {
        return {error: "error: greater then 5 not allowed"}
    } else {
        return {message: "Good Data!"}
    }

  }

  const [data, action, pending] = useActionState(handleValidation);

  return (
    <>
      <div>AddUserApiComponent</div>
      <br />
      <br />
      <input
        type="text"
        onChange={(event) => {
          setName(event.target.value);
          event.target.value.length > 5 ? setNameErr(true) : setNameErr(false);
        }}
        placeholder="enter name"
      />
      <br />
      {nameErr ? (
        <span style={{ color: "red" }}>More then 5 not allowed</span>
      ) : null}
      <br />
      <br />

      <input
        type="text"
        onChange={(event) => {
          setCity(event.target.value);
          event.target.value.length > 5 ? setCityErr(true) : setCityErr(false);
        }}
        placeholder="enter city"
      />
      <br />
      {cityErr ? (
        <span style={{ color: "red" }}>
          City name should be less then 5 characters.
        </span>
      ) : null}
      <br />
      <br />

      <button
        onClick={() => {
          createUser();
        }}
        disabled={nameErr || cityErr}
      >
        Submit
      </button>

      <br />
      <br />
      <h3>{name && name}</h3>
      <br />
      <br />
      <h3>{city && city}</h3>



      <hr/><hr/><hr/>

       <form action={action}>
            <input type="text" name="name" placeholder="enter name" />

            <br/><br/>
            {data?.error && (<span style={{color:"red"}}>{data?.error}</span>)}
            <br/><br/>
            {data?.message && (<span style={{color:"green"}}>{data?.message}</span>)}
<br/><br/>

            <input type="text" name="city" placeholder="enter city "/>
            <br/><br/>
      <button>
        Submit
      </button>

       </form>
    </>
  );
}

export default AddUserApiComponent;
