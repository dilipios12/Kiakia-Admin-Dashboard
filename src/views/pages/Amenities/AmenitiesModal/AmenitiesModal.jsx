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
import { handelgetbyIdAmenities, handelupdateamenties } from "../../../../api/auth";
import { ToastContainer, toast } from "react-toastify";

function AmenitiesModal({ id, refreshData }) {
  const [visible, setVisible] = useState(false);
  const [amenitie, setAmenitie] = useState({
    name: "",
    status: " ", // default enabled
  });

  // Open modal & fetch data by id
  const handleOpen = async () => {
    setVisible(true);
    try {
      const data = await handelgetbyIdAmenities(id);
      if (data?.amenities) {
        setAmenitie({
          name: data.amenities.name || "",
          status: data.amenities.status?.toString() || "0",
        });
      }
    } catch (error) {
      console.error("Error fetching amenities:", error);
    }
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAmenitie((prev) => ({ ...prev, [name]: value }));
  };

  // Update function
const handleUpdate = async () => {
  try {
    const updatedAmenity = await handelupdateamenties(id, amenitie);
    toast.success("Amenity updated successfully!");
    if (refreshData && updatedAmenity) {
      refreshData(updatedAmenity); // send updated amenity to parent
    }
    setVisible(false);
  } catch (error) {
    toast.error("Error updating amenity");
    console.error("Error updating amenity:", error);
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
            Update Amenity
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          <CForm>
            <CFormInput
              type="text"
              name="name"
              label="Name"
              value={amenitie.name}
              onChange={handleChange}
            />

            <label htmlFor="status" className="mt-3 fw-semibold">
              Status
            </label>
            <select
              id="status"
              name="status"
              className="form-select"
              value={amenitie.status}
              onChange={handleChange}
            >
              <option value="1">Enabled</option>
              <option value="0">Disabled</option>
            </select>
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

export default AmenitiesModal;
