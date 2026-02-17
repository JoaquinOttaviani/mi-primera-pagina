// import { users } from "../Services/Api.js"
import { useEffect, useState } from 'react'

const Aside = () => {
    const [search, setSearch] = useState("")
    const [users,setUsers] = useState([])

    const fetchingData = async () => {
        try { const response = await fetch("https://dummyjson.com/users")
             console.log(response)
             if(!response.ok) {
                alert("Fallo el pedido")
                return
             }
             const data = await response.json()
             setUsers(data.users)
        }catch(error) {
            console.log(error.message)

        }
    }

    useEffect(() =>{fetchingData()}, [])

    const handleChange = (event) => {
        setSearch(event.target.value)
    }

    //filter()
    //for()
    //forEach

    const filteredUsers = users.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`
        return fullName.toLowerCase().includes(search.toLowerCase())
    })
   

     return (
        <aside>
            <h1>Chat UTN</h1>
            <input className="search" type="search" placeholder="Buscar contactos" onChange={handleChange} />
            {
            filteredUsers.length === 0 && <p className="not-found-text">No hay contactos</p> 
            }
            <ul>
                {
                    filteredUsers.map((user) => (
                    <li key = {user.id}> 
                        <img src={user.image} alt="foto de usuario" />
                        <div>
                            {user.firstName} {user.lastName}
                        <small>{user.address.country}</small>
                        </div>
                    </li>    
                    
                    ))
                }
            </ul>
        </aside>
    )
}

export{Aside}