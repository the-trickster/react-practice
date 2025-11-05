import React from 'react'
import { Link } from 'react-router'

function UserData() {

    const user_data = [
        { id: 1, name:"steve"},
        { id: 2, name:"bruce"},
        { id: 3, name:"tony"},
        { id: 4, name:"chris"},
        { id: 5, name:"mark"},
        { id: 6, name:"peter"},
    ]
  return (
    <>
    <div>UserData Dynamic routing pass the id and display data</div>
        {
            user_data.map((item, index) => (
                <div key={index}>
                    <h2><Link to={"/userdatalist/"+item.id} > {item.name} </Link></h2>
                </div>
            ))
        }


        <b>with name </b>
            <div>UserData Dynamic routing pass the id and display data</div>
        {
            user_data.map((item, index) => (
                <> 
                <div key={index}>
                    <h2><Link to={"/userdatalist/"+item.id+"/"+item.name} > {item.name} </Link></h2>
                </div>
                </>
            ))
        }

    </>

  )
}

export default UserData