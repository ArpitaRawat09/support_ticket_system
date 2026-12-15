import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Ticket,
    Clock,
    CheckCircle,
    PlusCircle
} from "lucide-react";

const Sidebar = ({ onCreateTicket }) => {

    return (

        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>Support Desk</h2>
            </div>

            <nav className="sidebar-menu">

                <NavLink to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <div className="sidebar-heading">
                    TICKETS
                </div>

                <button
                    className="sidebar-link"
                    onClick={onCreateTicket}
                >
                    <PlusCircle size={20} />
                    <span>Create Ticket</span>
                </button>

                <NavLink
                    to="/dashboard"
                    className="sidebar-link"
                >
                    <Ticket size={20} />
                    <span>All Tickets</span>
                </NavLink>

                <NavLink
                    to="/dashboard"
                    className="sidebar-link"
                >
                    <Clock size={20} />
                    <span>In Progress</span>
                </NavLink>

                <NavLink
                    to="/dashboard"
                    className="sidebar-link"
                >
                    <CheckCircle size={20} />
                    <span>Resolved</span>
                </NavLink>

            </nav>

        </aside>

    );

};

export default Sidebar;