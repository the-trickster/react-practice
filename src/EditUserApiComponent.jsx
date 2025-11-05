import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function EditUserApiComponent() {
    const [name, setName] = useState('');
    const [city, setCity] = useState('');

    const navigate = useNavigate();

    const params = useParams();
    console.log(params);

    useEffect(() => {
        getUserData();
    }, [])

    async function getUserData() {
        const url = "http://localhost:3000/users";
        let response = await fetch(url+"/"+params.id)
        console.log(" before json ", response);        
        response = await response.json();
        console.log(" after await => ", response)  
        setName(response.name)
        setCity(response.city) 
    }

    async function updateUser() {
        const url = "http://localhost:3000/users";
        let response = await fetch(url+"/"+params.id,{
            method: 'PUT',
            body:JSON.stringify({name, city})
        })
        console.log(" before json ", response);        
        response = await response.json();
        console.log(" after await => ", response)  
        navigate("/apilist") 
    }

  return (
    
    <>
    <div>EditUserApiComponent</div>
    <br/>
    <br/>
    <input type='text' value={name} onChange={(event) => {
        setName(event.target.value)}
        } placeholder='enter name' />
    <br/>
    <br/>
    <input type='text' value={city} onChange={(event) => {
        setCity(event.target.value)}
        } placeholder='enter city' />
    <br/>
    <br/>
    <button onClick={() => {
        updateUser()
    }}>Submit</button>

    <br/><br/>
    <h3>{name && name}</h3> 
    <br/><br/>
    <h3>{city && city}</h3> 
    </>

   

  )
}

export default EditUserApiComponent