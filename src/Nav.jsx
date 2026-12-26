import {NavLink} from 'react-router-dom'

// The old "Logged in as: guest" line is gone: students have no login, and mentors see their name on the dashboard.
function Nav() {
    return (
        <nav className="pg-nav" aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/studyroom">Study Room</NavLink>
            <NavLink to="/study-partner">Study Partner</NavLink>
            <NavLink to="/board">Room board</NavLink>
            <NavLink to="/notes">Notes</NavLink>
            <NavLink to="/tribute">Tribute</NavLink>
            <NavLink to="/check">🔑 Check your code</NavLink>
        </nav>
    )
}

export default Nav
