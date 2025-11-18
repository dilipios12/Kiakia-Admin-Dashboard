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
  CFormTextarea,
} from "@coreui/react";
import { handelgettypebyid, handelupdateprotypes } from "../../../../../api/auth";
import { ToastContainer, toast } from "react-toastify";

function UpdateProtype({ id, refreshData }) {
  const [visible, setVisible] = useState(false);
  const [amenitie, setAmenitie] = useState({
    name: "",
    description: "",
  });

  // Open modal & fetch data by id
  const handleOpen = async () => {
    setVisible(true);
    try {
      const response = await handelgettypebyid(id);
      const data = response?.data || response;
      if (data) {
        setAmenitie({
          name: data.name || "",
          description: data.description || "",
        });
      }
    } catch (error) {
      console.error("Error fetching type:", error);
    }
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAmenitie((prev) => ({ ...prev, [name]: value }));
  };

  // Update handler (close modal after save)
  const handleUpdate = async () => {
    try {
      const response = await handelupdateprotypes(id, amenitie);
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
      toast.error("Error updating property type");
      console.error("Error updating property type:", error);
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

            <CFormTextarea
              label="Description"
              rows={3}
              placeholder="Enter property description"
              name="description"
              value={amenitie.description}
              onChange={handleChange}
              required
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

export default UpdateProtype;
       

