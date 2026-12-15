const TicketCard = ({
    ticket,
    onView,
    onDelete,
    onStatusChange
}) => {

    return (

        <div className="ticket-card">

            <div className="ticket-card-header">

                <h3>{ticket.subject}</h3>

                <span className={`priority ${ticket.priority.toLowerCase()}`}>
                    {ticket.priority}
                </span>

            </div>

            <div className="ticket-card-body">

                <p>
                    <strong>Ticket ID:</strong>
                    {" "}
                    {ticket._id.slice(-6)}
                </p>

                <p>
                    <strong>Customer:</strong>
                    {" "}
                    {ticket.customerName}
                </p>

                <p>
                    <strong>Email:</strong>
                    {" "}
                    {ticket.customerEmail}
                </p>

                <p>
                    <strong>Description:</strong>
                    {" "}
                    {ticket.description}
                </p>

                <p>
                    <strong>Created:</strong>
                    {" "}
                    {new Date(ticket.createdAt).toLocaleDateString()}
                </p>

            </div>

            <div className="ticket-card-footer">

                <select
                    value={ticket.status}
                    onChange={(e) =>
                        onStatusChange(ticket._id, e.target.value)
                    }
                >

                    <option value="Open">Open</option>

                    <option value="In Progress">
                        In Progress
                    </option>

                    <option value="Resolved">
                        Resolved
                    </option>

                </select>

                <button onClick={() => onView(ticket._id)}>
                    View
                </button>

                <button onClick={() => onDelete(ticket._id)}>
                    Delete
                </button>

            </div>

        </div>

    );

};

export default TicketCard;