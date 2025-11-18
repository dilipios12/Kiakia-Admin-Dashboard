import React, { useState, useEffect } from "react";
import { CCard, CCardHeader, CButton, CBadge, CCardBody } from "@coreui/react";
import { handelgetallpropertytypes, handeldeletedeleteproperty } from "../../../../api/auth";
import UpdateProtype from "../Propertytypes/UpdateProtype/UpdateProtype";
import DeleteConfirmation from "../../DeleteOrder/DeleteOrder";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Propertytypes() {
    const navigate = useNavigate();
    const [bedrooms, setBedRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    useEffect(() => {
        fetchPropertybedRoooms();
    }, []);

    const fetchPropertybedRoooms = async () => {
        try {
            const data = await handelgetallpropertytypes();
            setBedRooms(data.types || []); // make sure API response has `types`
        } catch (error) {
            console.error("Error fetching properties:", error);
        } finally {
            setLoading(false);
        }
    };


    // Update property row after editing
    // Update property row after editing
    const handleRefreshRow = (updatedType) => {
        setBedRooms((prev) =>
            prev.map((item) => (item._id === updatedType._id ? updatedType : item))
        );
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
            const data = await handeldeletedeleteproperty(deleteId);
            setBedRooms((prev) => prev.filter((item) => item._id !== deleteId)); // remove from UI
            toast.success("Property deleted successfully!");

            setVisible(false);
            setDeleteId(null);
        } catch (error) {
            console.error("Error deleting:", error);
            toast.error("Failed to delete property");
        }
    };



    if (loading) return <p>Loading properties...</p>;

    
    return (
        <CCard>
            <CCardHeader className="font-weight-bold">
                <div className="row align-items-center">
                    <div className="col-12 col-md-8 mb-2 mb-md-0">Property Types</div>
                    <div className="col-12 col-md-4 text-md-end text-center">
                        <CButton color="primary" className="position-relative" onClick={() => navigate("/user/create/propertytype")}>
                            Add PropertyTypes
                            <CBadge color="danger" position="top-end" shape="rounded-pill">
                                {bedrooms.length}+ <span className="visually-hidden">unread messages</span>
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
                                <th>Description</th>
                                <th>Status</th>

                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bedrooms.map((item, index) =>
                                <tr key={item._id}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.description}</td>
                                    <td>
                                        {String(item.status) === "1" ? "Enabled" : String(item.status) === "0" ? "Disabled" : ""}

                                    </td>

                                    <td className="text-center">
                                        <div className="d-flex flex-column flex-md-row gap-2 justify-content-center">
                                            <CButton
                                                size="sm"
                                                color="danger"
                                                onClick={() => openDeleteModal(item._id)}
                                            >
                                                Delete
                                            </CButton>
                                            <UpdateProtype id={item._id} refreshData={handleRefreshRow} />
                                        </div>
                                    </td>

                                </tr>)}

                        </tbody>


                    </table>

                    <DeleteConfirmation
                        visible={visible}
                        hideModal={() => setVisible(false)}
                        confirmDelete={confirmDelete}
                        message="want to delete this property?"
                    />

                </div>
            </CCardBody>
            <ToastContainer />
        </CCard>
    )
}
export default Propertytypes;