import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';

function GetApiComponent() {
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState();

    const navigate = useNavigate()
    useEffect(() => {
        setLoading(true)
        getUserData();
    }, [])
    async function getUserData() {
        const url = "http://localhost:3000/users";
        let response = await fetch(url);
        // console.log(response)
        response = await response.json();
        console.log("response coming: => ", response) 
        setUserData(response);
        setLoading(false)
    }

    async function deleteUserData(user) {
          const url = "http://localhost:3000/users";
        console.log("from here" , url + "/" +user.id);

        let response = await fetch(url + "/" +user.id, {
            method: "DELETE"
        })
        // console.log(" before json ", response);        
        response = await response.json();
        console.log(" after await => ", response) 
        getUserData()
    }

    function editUserData(user) {
        console.log(" edit user data ")
        navigate("/edituser/"+user.id)
    }

  return (
    <><div>


        {/* {!loading ? 
            <h3 style={{display:'flex', justifyContent:'space-around', listStyle:'none'}}>{
            userData && userData.map((user, index) => (
                    <li key={index}>
                        <ul>index: {index+1}</ul>
                        <ul>{user.name}</ul>
                        <ul>{user.city}</ul>
                        <br/>    <br/>
                       
                    </li>
                ))
            }</h3>
        : <h2>Data is loading........</h2>} */}


{!loading ? 
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
            <tr>
                <th style={{ border: '1px solid black', padding: '8px' }}>Index</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>City</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Delete Action</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Edit Action</th>
            </tr>
        </thead>
        <tbody>
            {userData && userData.map((user, index) => (
                <tr key={index}>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{index + 1}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{user.name}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{user.city}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}><button onClick={() => {deleteUserData(user)}} className='danger'>Delete</button></td>
                    <td style={{ border: '1px solid black', padding: '8px' }}><button onClick={() => {editUserData(user)}} className='danger'>Edit</button></td>
                </tr>
            ))}
        </tbody>
    </table>
: <h2>Data is loading........</h2>}





    </div>
    </>

  )
}

export default GetApiComponent