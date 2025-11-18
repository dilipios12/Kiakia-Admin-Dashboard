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

import {
    handelgetorderbyid,
    handelupdatebedrooms,
} from "../../../../../api/auth";
import { ToastContainer, toast } from "react-toastify";

function UpdateBedRooms({ id, refreshData }) {
    const [visible, setVisible] = useState(false);
    const [bedRooms, setBedRooms] = useState({
        bedroom: "",
        status: "0",
    })

    // Open modal & fetch data by ID
    // Open modal & fetch data by ID
    const handleOpen = async () => {
        setVisible(true);
        try {
            const data = await handelgetorderbyid(id);

            if (data?.bedroom) {
                setBedRooms({
                    bedroom: data.bedroom || "",
                    status: data.status?.toString() || "0",
                });
            }
        } catch (error) {
            console.error("Error fetching bedroom:", error);
        }
    };

    // Input change handler
    const handleChange = (e) => {
        const { name, value } = e.target;
        setBedRooms((prev) => ({ ...prev, [name]: value }));
    };
    // Update function
// Update function
const handleUpdate = async () => {
  try {
    const response = await handelupdatebedrooms(id, bedRooms);

    if (response?.data) {
      toast.success("Bedroom updated successfully!");
      setVisible(false);
      
      // Pass only updated bedroom object
      if (refreshData) {
        refreshData(response.data);
      }
    }
  } catch (error) {
    toast.error("Error updating bedroom");
    console.error("Error updating bedroom:", error);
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
                aria-labelledby="updateBedroomModal"
                alignment="center"
                backdrop="static"
                keyboard={false}
            >
                <CModalHeader className="bg-primary text-white">
                    <CModalTitle id="updateBedroomModal" className="fw-bold">
                        Update Property Bedroom
                    </CModalTitle>
                </CModalHeader>

                <CModalBody>
                    <CForm>
                        <CFormInput
                            type="text"
                            name="bedroom"
                            label="Bedroom"
                            value={bedRooms.bedroom}

                            onChange={handleChange}
                        />

                        <label htmlFor="status" className="mt-3 fw-semibold">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            className="form-select"
                            value={bedRooms.status}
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

export default UpdateBedRooms;
