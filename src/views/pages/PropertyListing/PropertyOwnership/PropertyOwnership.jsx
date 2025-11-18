import { CCard, CCardHeader, CButton, CBadge, CCardBody } from "@coreui/react";
import { ToastContainer, toast } from "react-toastify";
import { useState, useEffect } from "react";
import { handleGetOwnership, handelDeleteOwnership } from "../../../../api/auth";
import DeleteConfirmation from "../../DeleteOrder/DeleteOrder";
import { useNavigate } from "react-router-dom";
import UpdatePropertyOwnership from "./UpdatePropertyOwnership/UpdatePropertyOwnership";

function PropertyOwnership() {
    const navigate = useNavigate();
    const [ownership, setOwnership] = useState("");
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        fetchOwnership();
    }, []);

    const fetchOwnership = async () => {
        try {
            const data = await handleGetOwnership();
            setOwnership(data.data || []);
        } catch (error) {
            console.error("Error fetching Property Ownership:", error);
        } finally {
            setLoading(false);
        }
    };

    // Open modal with selected ID
    const openDeleteModal = (id) => {
        console.log(id);
        setDeleteId(id);
        setVisible(true);
    };

    // Confirm delete
    const confirmDelete = async () => {
        try {
            const data = await handelDeleteOwnership(deleteId);
            toast.success("Deleted successfully!");
            setOwnership((prev) => prev.filter((item) => item._id !== deleteId)); // remove from UI
            setVisible(false);
            setDeleteId(null);
            fetchOwnership()
        } catch (error) {
            console.error("Error deleting:", error);
            toast.error("Failed to delete Ownership");
        }
    };

    if (loading) return <p>Loading Property Ownership ...</p>;

    const handleRefreshRow = (updatedListing) => {
        setOwnership((prev) =>
            prev.map((item) => (item._id === updatedListing._id ? updatedListing : item))
        );
    };

    return (
        <div className="container-fluid p-3">
            <CCard>
                <CCardHeader className="font-weight-bold bg-light">
                    <div className="row align-items-center">
                        {/* Title */}
                        <div className="col-12 col-md-8 mb-2 mb-md-0">
                            <h5 className="mb-0">Property Ownership</h5>
                        </div>
                        {/* Button */}
                        <div className="col-12 col-md-4 text-md-end text-center">
                            <CButton
                                color="primary"
                                className="position-relative"
                                onClick={() => navigate("/user/create/ownership")}>
                                Add Property Ownership
                                <CBadge
                                    color="danger"
                                    position="top-end"
                                    shape="rounded-pill"
                                >
                                    {ownership.length}+
                                    <span className="visually-hidden">unread messages</span>
                                </CBadge>
                            </CButton>
                        </div>
                    </div>
                </CCardHeader>
                <CCardBody>
                    <div className="table-responsive">
                        <table className="table table-striped table-hover align-middle">
                            <thead className="table-light ">
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    ownership.map((item, index) =>
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>
                                            <td>{item.name}</td>
                                            <td className="">
                                                <div className="d-flex flex-column flex-md-row gap-2">
                                                    <CButton
                                                        size="sm"
                                                        color="danger"
                                                        onClick={() => openDeleteModal(item._id)}
                                                    >
                                                        Delete
                                                    </CButton>
                                                    <UpdatePropertyOwnership id={item._id} refreshData={handleRefreshRow} />
                                                </div>
                                            </td>
                                        </tr>)
                                }
                            </tbody>
                        </table>
                        <DeleteConfirmation
                            visible={visible}
                            hideModal={() => setVisible(false)}
                            confirmDelete={confirmDelete}
                            message="Want to delete this Property Ownership?"
                        />
                    </div>
                    <ToastContainer />
                </CCardBody>
            </CCard>
        </div>
    )
}

export default PropertyOwnership;