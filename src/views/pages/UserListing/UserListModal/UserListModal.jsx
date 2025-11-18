import React, { useState } from 'react'
import {
    CButton,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CCard,
    CForm,
    CFormInput,
    CContainer,
    CRow,
    CCol
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilEyedropper } from '@coreui/icons'
import { ToastContainer, toast } from 'react-toastify';
import { handelUpdateUserDetails, handleGetUserDetailsById } from '../../../../api/auth';


function UserlistModal({ id, refreshData }) {
    const [visible, setVisible] = useState(false);

    const [userDetails, setUserDetails] = useState({
        id: id,
        first_name: "",
        last_name: "",
        user_email: "",
        user_phone: "",
        address1: "",
        address2: "",
        city: "",
        zipcode: "",
        country: "",
        company: "",
        user_type_id: "",
    });

    // Input change handler
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails((prev) => ({ ...prev, [name]: value }));
    };

    // Open modal & fetch data by id
    const handleOpen = async () => {
        setVisible(true);
        try {
          const response = await handleGetUserDetailsById(id);
          const data = response?.data || response;
          if (data) {
            setUserDetails({
                id: id,
                first_name: data.first_name || "",
                last_name: data.last_name || "",
                user_email: data.user_email || "",
                user_phone: data.user_phone || "",
                address1: data.address1 || "",
                address2: data.address2 || "",
                city: data.city || "",
                country: data.country || "",
                zipcode: data.zipcode || "",
                company: data.company || "",
                user_type_id: data.user_type_id || "",
            });
          }
        } catch (error) {
          console.error("Error fetching type:", error);
        }
    };

    // handle Update User Details
    const handleUpdateUser = async () => {
        try {
          const response = await handelUpdateUserDetails(userDetails);
          const updatedType = response?.data || response;
    
          if (updatedType) {
            toast.success("Updated successfully!");
    
            // ✅ Close modal immediately
            setVisible(false);
    
            // ✅ Update parent list
            if (refreshData) {
              refreshData(updatedType);
            }
          }
        } catch (error) {
            console.log(error)
          toast.error(error?.error || "Error updating user details");
          console.error("Error updating user details:", error);
        }
    };

    return (
        <CCard className="border-0 shadow-none bg-transparent">
            <CButton size="sm" color="primary" onClick={() => handleOpen()}>
                <CIcon icon={cilEyedropper} /> Edit
            </CButton>

            <CModal
                visible={visible}
                onClose={() => setVisible(false)}
                aria-labelledby="updateUserModal"
                size="lg"
                alignment="center"
                backdrop="static"
                keyboard={false} 
            >
                <CModalHeader
                    className="bg-primary text-white d-flex align-items-center justify-content-between"
                    style={{ borderRadius: "10px 10px 0 0", padding: "15px 20px" }}
                >
                    <CModalTitle
                        id="updateUserModal"
                        className="fw-bold"
                        style={{ fontSize: "1.2rem", letterSpacing: "0.5px", textTransform: "uppercase" }}
                    >
                        Update User
                    </CModalTitle>
                </CModalHeader>

                <CModalBody>
                    <CForm>
                        <CContainer>
                            <CRow className='py-2'>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="first_name"
                                        label="First Name"
                                        placeholder="First Name"
                                        value={userDetails.first_name}
                                        onChange={handleChange}
                                    />
                                </CCol>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="last_name"
                                        label="Last Name"
                                        placeholder="Last Name"
                                        value={userDetails.last_name}
                                        onChange={handleChange}
                                    />
                                </CCol>
                            </CRow>
                            <CRow className='py-2'>
                                <CCol md="6">
                                    <CFormInput
                                        type="email"
                                        name="user_email"
                                        label="Email Address"
                                        placeholder="name@example.com"
                                        value={userDetails.user_email}
                                        onChange={handleChange}
                                    />
                                </CCol>
                                <CCol md="6">
                                    <CFormInput
                                        type="number"
                                        name="user_phone"
                                        label="Phone Number"
                                        placeholder="+91-6307661853"
                                        value={userDetails.user_phone}
                                        onChange={handleChange}
                                    />
                                </CCol>
                            </CRow>
                            <CRow className='py-2'>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="address1"
                                        label="Address 1"
                                        placeholder="Address 1"
                                        value={userDetails.address1}
                                        onChange={handleChange}
                                    />
                                </CCol>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="address2"
                                        label="Address 2"
                                        placeholder="Address 2"
                                        value={userDetails.address2}
                                        onChange={handleChange}
                                    />
                                </CCol>
                            </CRow>
                            <CRow className='py-2'>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="city"
                                        label="City"
                                        placeholder="City"
                                        value={userDetails.city}
                                        onChange={handleChange}
                                    />
                                </CCol>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="zipcode"
                                        label="Postal Code"
                                        placeholder="Postal Code"
                                        value={userDetails.zipcode}
                                        onChange={handleChange}
                                    />
                                </CCol>
                            </CRow>
                            <CRow className='py-2'>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="country"
                                        label="Country"
                                        placeholder="Country"
                                        value={userDetails.country}
                                        onChange={handleChange}
                                    />
                                </CCol>
                                <CCol md="6">
                                    <CFormInput
                                        type="text"
                                        name="company"
                                        label="Company"
                                        placeholder="Company"
                                        value={userDetails.company}
                                        onChange={handleChange}
                                    />
                                </CCol>
                            </CRow>
                        </CContainer>
                    </CForm>

                </CModalBody>
                <CModalFooter className="d-flex justify-content-between">
                    <CButton color="secondary" onClick={() => setVisible(false)}>
                        Close
                    </CButton>
                    <CButton color="primary" onClick={handleUpdateUser}>Save changes</CButton>
                </CModalFooter>
            </CModal>

            <ToastContainer />
        </CCard>
    )
}

export default UserlistModal
