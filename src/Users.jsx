import User from './User'
import './Users.css'
import { useEffect, useState } from "react"


export default function Users () {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then (response => response.json())
        .then (data => setUsers(data))
    }, [])


    return(
        <div className='box'>
           <h3> Users:{users.length }</h3>
           {
            users.map(user => <User user ={user}></User>)
           }
           
        </div>
    )
}


// 1.useState to hold data
//  2. useEffect with dependency array
//  3. use fetch to load data 
//  4. use loaded data to the state
// 5. display data on the component