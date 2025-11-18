

import React, { useState, useEffect } from "react";
import { CCard, CCardHeader, CButton, CBadge, CCardBody } from "@coreui/react";
import { handelgetfurnishing, handeldeletefurnishing } from "../../../../api/auth";
import UpdateFurnishing from "../PropertyFurnishing/UpdateFurnishing/UpdateFurnishing";
import DeleteConfirmation from "../../DeleteOrder/DeleteOrder";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function PropertyFurnishing() {
    const navigate = useNavigate();
    const [furnishing, setFurnishing] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    useEffect(() => {
        fetchPropertyFurnishing();
    }, []);

    const fetchPropertyFurnishing = async () => {
        try {
            const data = await handelgetfurnishing();
            setFurnishing(data.data || []); // make sure API response has `types`
        } catch (error) {
            console.error("Error fetching properties:", error);
        } finally {
            setLoading(false);
        }
    };


    // Update property row after editing
    const handleRefreshRow = (updatedBedroom) => {
        setFurnishing((prev) =>
            prev.map((item) => (item._id === updatedBedroom._id ? updatedBedroom : item))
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
            const data = await handeldeletefurnishing(deleteId);
            setFurnishing((prev) => prev.filter((item) => item._id !== deleteId)); // remove from UI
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
            <CCardHeader className="font-weight-bold bg-light">
                <div className="row align-items-center">
                    {/* Title */}
                    <div className="col-12 col-md-8 mb-2 mb-md-0">
                        <h5 className="mb-0">Furnishing Status</h5>
                    </div>
                    {/* Button */}
                    <div className="col-12 col-md-4 text-md-end text-center">
                        <CButton
                            color="primary"
                            className="position-relative"
                            onClick={() => navigate("/user/create/furnishing")}>
                            Add Furnishing Status
                            <CBadge
                                color="danger"
                                position="top-end"
                                shape="rounded-pill"
                            >
                                {furnishing.length}+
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
                                <th>Furnishing Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {furnishing.map((item, index) =>
                                <tr key={item._id}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>
                                        <div className="d-flex flex-column flex-md-row gap-2">
                                            <CButton
                                                size="sm"
                                                color="danger"
                                                onClick={() => openDeleteModal(item._id)}
                                            >
                                                Delete
                                            </CButton>
                                            <UpdateFurnishing id={item._id} refreshData={handleRefreshRow} />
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
                    <ToastContainer />
                </div>
            </CCardBody>
        </CCard>
    )
}
export default PropertyFurnishing;


