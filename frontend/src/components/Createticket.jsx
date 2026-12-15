import { useState } from "react";

const CreateTicket = ({ onCreate, onClose }) => {

    const [formData, setFormData] = useState({

        customerName: "",
        customerEmail: "",
        subject: "",
        description: "",
        priority: "Medium"

    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {

            setError("Please enter a valid email address");

            return;

        }

        try {

            await onCreate(formData);

            onClose();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to create ticket"
            );

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Create New Ticket</h2>

                {error && <div className="error">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <input
                        name="customerName"
                        placeholder="Customer Name"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="customerEmail"
                        placeholder="Customer Email"
                        value={formData.customerEmail}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >

                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>

                    </select>

                    <div className="modal-actions">

                        <button type="submit">
                            Create Ticket
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default CreateTicket;