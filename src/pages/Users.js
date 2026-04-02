import axios from 'axios'
import {useState, useEffect, useMemo, useDeferredValue} from 'react'
import {fetchGroups, createUser, fetchUsers, deleteUsers} from '../services/Api'
import '../App.css'

function Users() {
    const [users, setUsers] = useState([])
    const [groups, setGroups] = useState([])
    const [filter, setFilter] = useState('')
    const [sort, setSort] = useState('id')
    const [ids_to_delete, setIds] = useState([])
    const deferredFilter = useDeferredValue(filter)
    const deferredSort = useDeferredValue(sort)
    const [newUser, setNewUser] = useState({
        'name' : '', 
        'email' : '',
        'phone' : '',
        'group' : ''
    })
    
    const filtered_users = useMemo(function(){
        return users.filter(user => user.name.includes(filter)).sort(function(a, b){
            if (sort == '') return 0
            a = a[sort]
            b = b[sort]
            if (a > b) return 1
            if (a < b) return -1
            return 0
        })
    }, [users, deferredFilter, deferredSort])
    
    useEffect(function(){
        fetchUsers(setUsers)
        fetchGroups(setGroups)
    }, [])
    
    function toggleDeletion(id){
        if (ids_to_delete.includes(id)){
            setIds(ids_to_delete.filter(element => element != id))
        }else{
            setIds([...ids_to_delete, id])
        }
    }
    
    function toggleAll(value){
        if(value){
            setIds(filtered_users.map(function(user){                
                return user.id
            }))
        }else{
            setIds([])
        }
    }
    
    return (
        <main className="users-page">
            <div className="users-table-shell">
            <table className="users-table">
                <thead>
                    <tr>
                        <th>
                            <input type = 'checkbox' checked = {ids_to_delete.length == filtered_users.length && filtered_users.length > 0} onChange = {(e) => toggleAll(e.target.checked)}/>
                        </th>
                        <th className = {sort == 'id' ? 'sort-option-active' : ''} onClick = {(e) => setSort('id')}>ID</th>
                        <th className = {sort == 'name' ? 'sort-option-active' : ''} onClick = {(e) => setSort('name')}>Name</th>
                        <th className = {sort == 'group' ? 'sort-option-active' : ''} onClick = {(e) => setSort('group')}>Group</th>
                        <th className = {sort == 'email' ? 'sort-option-active' : ''} onClick = {(e) => setSort('email')}>Email</th>
                        <th className = {sort == 'phone' ? 'sort-option-active' : ''} onClick = {(e) => setSort('phone')}>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered_users.map(function(user){
                        return  (
                            <tr key = {user.id}>
                                <th><input type = 'checkbox' checked = {ids_to_delete.includes(user.id)} onChange = {() => toggleDeletion(user.id)} /></th>
                                <th>{user.id}</th>
                                <th>{user.name}</th>
                                <th>{user.group}</th>
                                <th>{user.email}</th>
                                <th>{user.phone}</th>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
            </div>
            <div className = "operation-panel">
                <div className = "operation-create">
                    <div className={'floating-field ' + (newUser['name'] ? 'has-value' : '')}>
                        <input type = "text" placeholder = " " value={newUser['name']} onChange = {(e) => setNewUser({...newUser, 'name' : e.target.value})}/>
                        <label>Name</label>
                    </div>
                    <div className={'floating-field ' + (newUser['email'] ? 'has-value' : '')}>
                        <input type = "text" placeholder = " " value={newUser['email']} onChange = {(e) => setNewUser({...newUser, 'email' : e.target.value})} />
                        <label>Email</label>
                    </div>
                    <div className={'floating-field ' + (newUser['phone'] ? 'has-value' : '')}>
                        <input type = "tel" placeholder = " " value={newUser['phone']} onChange = {(e) => setNewUser({...newUser, 'phone' : e.target.value})} />
                        <label>Phone</label>
                    </div>
                    <div className="floating-field floating-field--select has-value">
                        <select value={newUser['group']} onChange = {(e) => setNewUser({...newUser, 'group' : e.target.value})}>
                            <option className = 'group-option' value = ''>
                                No group
                            </option>
                            {groups.map(function(group){
                                return (
                                    <option className = 'group-option' value = {group.name} key = {group.id}>
                                        {group.name} - {group.description}
                                    </option>
                                )
                            })}
                        </select>
                        <label>Group</label>
                    </div>
                    <button className = "operation-creating btn" onClick = {(e) => createUser(newUser).then(() => fetchUsers(setUsers))}>Create User</button>
                </div>
                <div className = "filtering-panel">
                    <div className={'floating-field ' + (filter ? 'has-value' : '')}>
                        <input type = "text" placeholder = " " value={filter} onChange = {(e) => setFilter(e.target.value)} />
                        <label>Search by name</label>
                    </div>
                </div>
                <button className = "operation-delete btn" onClick = {(e) => deleteUsers(ids_to_delete).then(() => setIds([])).then(() => fetchUsers(setUsers))}> Delete selected </button>
            </div>
        </main>
    )
}

export default Users;

