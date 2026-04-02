import {NavLink, Routes, Route, BrowserRouter} from 'react-router-dom'
import Welcome from './pages/Welcome'
import Groups from './pages/Groups'
import Users from './pages/Users'
import './App.css';

function App() {
  return (
    <BrowserRouter>
        <nav className = 'navbar'>
            <div className = 'nav-container'>
                <NavLink className = 'nav-link' to = '/'> Main </NavLink>
                <NavLink className = 'nav-link' to = '/groups'> Groups </NavLink>
                <NavLink className = 'nav-link' to = '/users'>Users</NavLink>
            </div>
        </nav>
        <main className="groups-page">
            <Routes>
                <Route path = '/' element = {<Welcome />} />
                <Route path = '/groups' element = {<Groups />} />
                <Route path = '/users' element = {<Users />} />
            </Routes>
        </main>
    </BrowserRouter>
  );
}

export default App;
