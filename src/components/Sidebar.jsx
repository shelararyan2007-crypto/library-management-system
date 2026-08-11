import { Link, useLocation } from "react-router-dom";

function Sidebar() {

    const location = useLocation();

    return (

        <div className="sidebar">

            <h2>📚 LIBRARY</h2>

            <ul>

                <li className={location.pathname === "/dashboard" ? "active" : ""}>
                    <Link to="/dashboard">🏠 Dashboard</Link>
                </li>

                <li className={location.pathname === "/books" ? "active" : ""}>
                    <Link to="/books">📖 Books</Link>
                </li>

                <li className={location.pathname === "/students" ? "active" : ""}>
                    <Link to="/students">👨‍🎓 Students</Link>
                </li>

                <li className={location.pathname === "/issue-book" ? "active" : ""}>
                    <Link to="/issue-book">🔄 Issue Book</Link>
                </li>

                <li className={location.pathname === "/return-book" ? "active" : ""}>
                    <Link to="/return-book">↩ Return Book</Link>
                </li>

                <li className={location.pathname === "/reports" ? "active" : ""}>
                    <Link to="/reports">📊 Reports</Link>
                </li>

            </ul>

        </div>

    );

}

export default Sidebar;