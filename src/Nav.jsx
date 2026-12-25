import {Link, useLocation} from 'react-router-dom'
import {useContext} from 'react'
import {UserContext} from './UserContext.jsx'

function Nav() {
    const {nickname} = useContext(UserContext);
    // the mentor dashboard shows its own "Logged in as", so "guest" there is wrong
    const onAdminPage = useLocation().pathname.startsWith('/admin');
    return (
        <nav style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", padding: "8px 0" }}>
            <Link to="/">Home</Link>
            <Link to="/studyroom">Study Room</Link>
            <Link to="/notes">Notes</Link>
            <Link to="/tribute">Tribute</Link>
            <Link to="/check">🔑 Check your code</Link>
            {!onAdminPage && <span>Logged in as: {nickname}</span>}
        </nav>
    )
}

export default Nav