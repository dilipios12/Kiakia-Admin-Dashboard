import React, { useState } from "react";
import { CCard, CCardHeader, CButton, CCardBody, CForm, CRow, CFormInput, CCol } from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilChevronLeft } from "@coreui/icons";
import { useNavigate } from "react-router-dom";
import{handelacreatebedroom} from "../../../../../api/auth";
import { ToastContainer,toast } from "react-toastify";
function AddBedRooms() {

    const [bedroom, setBedroom] = useState("");
const navigate=useNavigate();

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const data = await handelacreatebedroom(bedroom); // ✅ pass only the string
        if (data.status === 1) {
          toast.success("BedRoom added successfully!");
          setBedroom("");
          setTimeout(()=>{
          navigate("/user/property/bedrooms")
        },1000)
        } else {
          toast.error(data.error || "Failed to add bedRoom!");
        }
      } catch (error) {
        console.error("Error adding bedRoom:", error);
        toast.error("Something went wrong. Please try again.");
      }
    };
    return (
        <CCard>
            <CCardHeader>
                <div className="row align-items-center">
                    <div className="col-9">
                        <h4 className="mb-0">Add BedRooms</h4>
                    </div>
                    <div className="col-3 text-end">
                        <CButton color="primary" className="position-relative" onClick={() => navigate("/user/property/bedrooms")}>
                            <CIcon icon={cilChevronLeft} size="sm" />
                            &nbsp;  Back
                        </CButton>
                    </div>
                </div>
            </CCardHeader>

            <CCardBody>
                <CForm  onSubmit={handleSubmit}>
                    <CRow >
                        <CCol sm={12} className="mb-3">
                            <CFormInput
                                type="text"
                                label="Name"
                                placeholder="Enter Bedroom Count"
                                name="bedroom"
                                value={bedroom}
                                onChange={(e) => setBedroom(e.target.value)}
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
export default AddBedRooms;