
import React, { useState, useEffect } from "react";
import { CCard, CCardHeader, CButton, CBadge, CForm, CCardBody, CRow, CCol, CFormInput } from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilChevronLeft } from "@coreui/icons";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { handelAddfurnishing } from "../../../../../api/auth";
function AddFurnishing() {
    const [name, setName] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await handelAddfurnishing(name); // ✅ pass only the string
            if (data.status === 1) {
                toast.success("Added successfully!");
                setName("");
                setTimeout(() => {
                    navigate("/user/create/property/furnishing")
                }, 1000)
            } else {
                toast.error(data.error || "Failed to add amenity!");
            }
        } catch (error) {
            console.error("Error adding amenity:", error);
            toast.error("Something went wrong. Please try again.");
        }
    };
    return (
        <CCard>
            <CCardHeader className="text-uppercase font-weight-bold">
                <div className="row align-items-center">
                    <div className="col-9">
                        <h5 className="mb-0">Furnishing Status</h5>
                    </div>
                    <div className="col-3 text-end">
                        <CButton color="primary" className="position-relative" onClick={() => navigate("/user/property/furnishing")}>
                            <CIcon icon={cilChevronLeft} size="sm" />
                            Back
                            <CBadge color="danger" position="top-end" shape="rounded-pill">
                                {/* Example for count */}
                                {/* {amenities.length} */}
                            </CBadge>
                        </CButton>
                    </div>
                </div>
            </CCardHeader>


            <CCardBody>
                <CForm onSubmit={handleSubmit}>
                    <CRow>
                        <CCol sm={12} className="mb-3">
                            <CFormInput
                                type="text"
                                label="Name"
                                placeholder="Enter Furnishing Status"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </CCol>
                        <CCol sm={12} className="text-end">
                            <CButton color="primary" type="submit">
                                Submit
                            </CButton>
                        </CCol>
                    </CRow>
                </CForm>
            </CCardBody>
            <ToastContainer />
        </CCard>
    )
}
export default AddFurnishing;