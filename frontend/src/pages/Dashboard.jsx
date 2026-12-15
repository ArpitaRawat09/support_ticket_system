import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import TicketTable from "../components/Tickettable";
import CreateTicket from "../components/Createticket";

import api from "../services/api";

const Dashboard = () => {

    const navigate = useNavigate();

    const [tickets, setTickets] = useState([]);

    const [filter, setFilter] = useState("All");

    const [showModal, setShowModal] = useState(false);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // Fetch all tickets

    const fetchTickets = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await api.get("/tickets");

            setTickets(response.data.tickets);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to fetch tickets"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchTickets();

    }, []);

    // Create ticket

    const createTicket = async (data) => {

        await api.post("/tickets", data);

        await fetchTickets();

    };

    // Update status

    const updateStatus = async (id, status) => {

        try {

            await api.put(`/tickets/${id}`, { status });

            await fetchTickets();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update status"
            );

        }

    };

    // Delete ticket

    const deleteTicket = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this ticket?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/tickets/${id}`);

            await fetchTickets();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to delete ticket"
            );

        }

    };

    // Filter tickets

    const filteredTickets = filter === "All"

        ? tickets

        : tickets.filter(
            (ticket) => ticket.status === filter
        );

    // Ticket counts

    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        (ticket) => ticket.status === "Open"
    ).length;

    const progressTickets = tickets.filter(
        (ticket) => ticket.status === "In Progress"
    ).length;

    const resolvedTickets = tickets.filter(
        (ticket) => ticket.status === "Resolved"
    ).length;

    return (

        <div className="dashboard">

            <Navbar />

            <main className="dashboard-content">

                <div className="dashboard-header">

                    <div>

                        <h1>Support Ticket Dashboard</h1>

                        <p>
                            Manage and track your customer support tickets.
                        </p>

                    </div>

                    <button onClick={() => setShowModal(true)}>
                        + Create Ticket
                    </button>

                </div>

                {/* Ticket Summary */}

                <div className="stats-container">

                    <div className="stat-card">

                        <h3>Total Tickets</h3>

                        <h1>{totalTickets}</h1>

                    </div>

                    <div className="stat-card">

                        <h3>Open Tickets</h3>

                        <h1>{openTickets}</h1>

                    </div>

                    <div className="stat-card">

                        <h3>In Progress</h3>

                        <h1>{progressTickets}</h1>

                    </div>

                    <div className="stat-card">

                        <h3>Resolved</h3>

                        <h1>{resolvedTickets}</h1>

                    </div>

                </div>

                {/* Ticket List */}

                <div className="ticket-section">

                    <div className="ticket-header">

                        <h2>All Tickets</h2>

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >

                            <option value="All">All</option>

                            <option value="Open">Open</option>

                            <option value="In Progress">
                                In Progress
                            </option>

                            <option value="Resolved">
                                Resolved
                            </option>

                        </select>

                    </div>

                    {loading ? (

                        <p>Loading tickets...</p>

                    ) : error ? (

                        <p className="error">{error}</p>

                    ) : (

                        <TicketTable

                            tickets={filteredTickets}

                            onStatusChange={updateStatus}

                            onDelete={deleteTicket}

                            onView={(id) =>
                                navigate(`/tickets/${id}`)
                            }

                        />

                    )}

                </div>

            </main>

            {showModal && (

                <CreateTicket

                    onCreate={createTicket}

                    onClose={() => setShowModal(false)}

                />

            )}

        </div>

    );

};

export default Dashboard;