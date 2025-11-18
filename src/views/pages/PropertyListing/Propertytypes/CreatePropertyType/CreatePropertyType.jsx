

import {
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CRow,
  CCol,
  CFormInput,
  CFormSelect,
  CButton,
  CBadge,
  CFormTextarea
} from "@coreui/react";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import CIcon from "@coreui/icons-react";
import { cilChevronLeft } from "@coreui/icons";
import { handelaProType } from "../../../../../api/auth";
import {ToastContainer,toast } from "react-toastify"; // ✅ Import toast
import "react-toastify/dist/ReactToastify.css";

function CreatePropertyType() {
  const [name, setName] = useState("");
  const [description,setDescription]=useState("");
   const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const data = await handelaProType(name,description); // ✅ pass only the string
    if (data.status === 1) {
      toast.success("Amenity added successfully!");
      setName("");
      setDescription("")
      setTimeout(()=>{
      navigate("/user/property/types")
      },1000)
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
            <h5 className="mb-0">Property Type</h5>
          </div>
          <div className="col-3 text-end">
            <CButton color="primary" className="position-relative" onClick={() => navigate("/user/property/types")}>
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
                label="Property Types"
                placeholder="Property Type"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </CCol>


            <CCol sm={12} className="mb-3">
              <CFormTextarea
                label="Description"
                rows={3}
                placeholder="Enter property description"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
      <ToastContainer/>
    </CCard>
  );
}

export default CreatePropertyType;
