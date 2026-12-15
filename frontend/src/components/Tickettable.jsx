const TicketTable = ({
    tickets,
    onStatusChange,
    onDelete,
    onView
}) => {

    return (

        <div className="table-container">

            <table>

                <thead>

                    <tr>

                        <th>Ticket ID</th>
                        <th>Customer</th>
                        <th>Subject</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Created Date</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {tickets.length === 0 ? (

                        <tr>
                            <td colSpan="7">
                                No tickets found
                            </td>
                        </tr>

                    ) : (

                        tickets.map((ticket) => (

                            <tr key={ticket._id}>

                                <td>{ticket._id.slice(-6)}</td>

                                <td>{ticket.customerName}</td>

                                <td>{ticket.subject}</td>

                                <td>
                                    <span className={`priority ${ticket.priority.toLowerCase()}`}>
                                        {ticket.priority}
                                    </span>
                                </td>

                                <td>

                                    <select
                                        value={ticket.status}
                                        onChange={(e) =>
                                            onStatusChange(
                                                ticket._id,
                                                e.target.value
                                            )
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

                                </td>

                                <td>
                                    {new Date(
                                        ticket.createdAt
                                    ).toLocaleDateString()}
                                </td>

                                <td>

                                    <button onClick={() => onView(ticket._id)}>
                                        View
                                    </button>

                                    <button onClick={() => onDelete(ticket._id)}>
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

};

export default TicketTable;