import { CCard, CCardHeader, CButton, CBadge, CCardBody } from "@coreui/react";
import { ToastContainer, toast } from "react-toastify";
import { useState, useEffect } from "react";
import { handleGetPropertyAge, handelDeletePropertyAge } from "../../../../api/auth";
import DeleteConfirmation from "../../DeleteOrder/DeleteOrder";
import { useNavigate } from "react-router-dom";
import UpdatePropertyAge from "./UpdatePropertyAge/UpdatePropertyAge";

function PropertyAge() {
    const navigate = useNavigate();
    const [propertyAge, setPropertyAge] = useState("");
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        fetchPropertyAge();
    }, []);

    const fetchPropertyAge = async () => {
        try {
            const data = await handleGetPropertyAge();
            setPropertyAge(data.data || []);
        } catch (error) {
            console.error("Error fetching Property Age:", error);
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
            const data = await handelDeletePropertyAge(deleteId);
            toast.success("Deleted successfully!");
            setPropertyAge((prev) => prev.filter((item) => item._id !== deleteId)); // remove from UI
            setVisible(false);
            setDeleteId(null);
            fetchPropertyAge()
        } catch (error) {
            console.error("Error deleting:", error);
            toast.error("Failed to delete Property Age");
        }
    };

    if (loading) return <p>Loading Property Age ...</p>;

    const handleRefreshRow = (updatedListing) => {
        setPropertyAge((prev) =>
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
                            <h5 className="mb-0">Property Age</h5>
                        </div>
                        {/* Button */}
                        <div className="col-12 col-md-4 text-md-end text-center">
                            <CButton
                                color="primary"
                                className="position-relative"
                                onClick={() => navigate("/user/create/propertyage")}>
                                Add Property Age
                                <CBadge
                                    color="danger"
                                    position="top-end"
                                    shape="rounded-pill"
                                >
                                    {propertyAge.length}+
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
                                    propertyAge.map((item, index) =>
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
                                                    <UpdatePropertyAge id={item._id} refreshData={handleRefreshRow} />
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
                            message="Want to delete this Property Age?"
                        />
                    </div>
                    <ToastContainer />
                </CCardBody>
            </CCard>
        </div>
    )
}

export default PropertyAge;