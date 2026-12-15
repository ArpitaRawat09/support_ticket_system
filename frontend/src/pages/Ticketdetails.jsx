import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const TicketDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchTicket = async () => {

            try {

                const response = await api.get(`/tickets/${id}`);

                setTicket(response.data.ticket);

            } catch (error) {

                alert(
                    error.response?.data?.message ||
                    "Unable to fetch ticket"
                );

            } finally {

                setLoading(false);

            }

        };

        fetchTicket();

    }, [id]);

    if (loading) return <p>Loading ticket...</p>;

    if (!ticket) return <p>Ticket not found</p>;

    return (

        <div className="details-container">

            <button onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <h1>Ticket Details</h1>

            <p><strong>Customer:</strong> {ticket.customerName}</p>

            <p><strong>Email:</strong> {ticket.customerEmail}</p>

            <p><strong>Subject:</strong> {ticket.subject}</p>

            <p><strong>Description:</strong> {ticket.description}</p>

            <p><strong>Priority:</strong> {ticket.priority}</p>

            <p><strong>Status:</strong> {ticket.status}</p>

            <p>
                <strong>Created:</strong>
                {" "}
                {new Date(ticket.createdAt).toLocaleString()}
            </p>

            <p>
                <strong>Updated:</strong>
                {" "}
                {new Date(ticket.updatedAt).toLocaleString()}
            </p>

        </div>

    );

};

export default TicketDetails;