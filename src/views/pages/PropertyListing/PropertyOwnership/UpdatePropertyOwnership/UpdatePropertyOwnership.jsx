import { useState } from "react";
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
} from "@coreui/react";

import { handleGetOwnershipById, handleUpdateOwnership } from "../../../../../api/auth";
import { ToastContainer, toast } from "react-toastify";

function UpdatePropertyOwnership({ id, refreshData }) {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");

  // Open modal & fetch data by id
  const handleOpen = async () => {
    setVisible(true);
    try {
      const data = await handleGetOwnershipById(id);
      if (data) {
        setName({
          name: data.name || "",
        });
      }
    } catch (error) {
      console.error("Error fetching Property Ownerships:", error);
    }
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setName((prev) => ({ ...prev, [name]: value }));
  };

  // Update function
const handleUpdate = async () => {
  try {
    const updatedOtherRooms = await handleUpdateOwnership(id, name);
    toast.success("Property Ownership updated successfully!");
    if (refreshData && updatedOtherRooms) {
      refreshData(updatedOtherRooms);
    }
    setVisible(false);
  } catch (error) {
    toast.error("Error updating Property Ownership");
    console.error("Error updating Property Ownership:", error);
  }
};


  return (
    <CCard className="border-0 shadow-none bg-transparent">
      <CButton size="sm" color="primary" onClick={handleOpen}>
        Update
      </CButton>

      <CModal
        visible={visible}
        onClose={() => setVisible(false)}
        aria-labelledby="updateAmenityModal"
        alignment="center"
        backdrop="static"
        keyboard={false}
      >
        <CModalHeader className="bg-primary text-white d-flex align-items-center justify-content-between">
          <CModalTitle id="updateAmenityModal" className="fw-bold">
            Update Property Ownership
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          <CForm>
            <CFormInput
              type="text"
              name="name"
              label="Name"
              value={name.name}
              onChange={handleChange}
            />
          </CForm>
        </CModalBody>

        <CModalFooter className="d-flex justify-content-between">
          <CButton color="secondary" onClick={() => setVisible(false)}>
            Close
          </CButton>
          <CButton color="primary" onClick={handleUpdate}>
            Save changes
          </CButton>
        </CModalFooter>
      </CModal>

      <ToastContainer />
    </CCard>
  );
}

export default UpdatePropertyOwnership;
