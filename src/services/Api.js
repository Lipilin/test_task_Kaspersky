import axios from 'axios'

const BASE_API_HOST = 'http://localhost:3001/'

async function fetchGroups(setGroups){
    try{
        const result = await axios.get(`${BASE_API_HOST}groups`)
        setGroups(result.data)
    }catch(err){
        console.log(err)
    }
}

async function fetchUsers(setUsers){
    try{
        const result = await axios.get(`${BASE_API_HOST}users`)
        setUsers(result.data)
    }catch(err){
        console.log(err)
    }
    return true
}

async function createUser(newUser){
    try{
        await axios.post(`${BASE_API_HOST}users`, newUser)
    }catch(error){
        console.log(error)
    }
}

async function deleteUsers(ids_to_delete){
    for(let id of ids_to_delete){
        try{
            await axios.delete(`http://localhost:3001/users/${id}`)
        }catch(error){
            console.log(error)
        }
    }
    return true
}

export {fetchGroups, createUser, fetchUsers, deleteUsers}
