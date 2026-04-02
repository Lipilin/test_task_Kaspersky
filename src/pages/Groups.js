import {useState, useEffect} from 'react'
import axios from 'axios'
import {fetchGroups} from '../services/Api'
import '../App.css'

function Groups() {
    const [groups, setGroups] = useState([])
    useEffect(function(){
        fetchGroups(setGroups);
    }, [])
    return (
        <div className="groups-table-shell">
        <table className="groups-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
               {groups.map((group) => {
                    return (
                    <tr key = {group.id}>
                        <th>{group.id}</th>
                        <th>{group.name}</th>
                        <th>{group.description}</th>
                    </tr>)
                })}
            </tbody>
        </table>
        </div>
    )
}

export default Groups;
