import React, { useState, useEffect } from "react";
import {
  CCard,
  CCardBody,
  CCardHeader,
  CForm,
  CFormInput,
  CRow,
  CCol,
  CButton,
  CFormTextarea,
} from "@coreui/react";

import { ToastContainer, toast } from "react-toastify";
import { createListing } from "../.../../../../../api/auth";
import CIcon from "@coreui/icons-react";
import { cilChevronLeft } from "@coreui/icons";
import { useNavigate } from "react-router-dom";
function AddPropertyList() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    property_name: "",
    property_location: "",
    listing_fee: "",
    property_street: "",
    property_city: "",
    property_state: "",
    property_zip: "",
    property_lat: "",
    property_long: "",
    description: "",
  });


  //         property_name,
  //   propery_location,
  //   listing_fee,
  //   property_images,
  //   description,
  //   property_added_by_user_id,
  //   property_street,
  //   property_city,
  //   property_state,
  //   property_zip,
  //   property_lat,
  //   property_long
  const [property_images, setPropertyImages] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setPropertyImages(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await createListing(formData, property_images);
      toast.success("Property listing created successfully!");
      console.log("Response:", response);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Error creating listing");
    }
  };

  return (
    <CCard className="p-3 shadow-sm">
      <CCardHeader>

        <div className="row align-items-center">
          <div className="col-9">
            <h4 className="mb-0">Add Property</h4>
          </div>
          <div className="col-3 text-end">
            <CButton color="primary" className="position-relative" onClick={() => navigate("/user/property/listing")}>
              <CIcon icon={cilChevronLeft} size="sm" />
              &nbsp;  Back
            </CButton>
          </div>
        </div>
      </CCardHeader>
      <CCardBody>
        <CForm onSubmit={handleSubmit}>

          <CRow>
            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="Property Name"
                placeholder="Enter property name"
                name="property_name"
                value={formData.property_name}
                onChange={handleChange}
              />
            </CCol>
            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="Property Location"
                placeholder="Enter location"
                name="property_location"
                value={formData.property_location}
                onChange={handleChange}
              />
            </CCol>

            <CCol sm={6} className="mb-3">
              <CFormInput
                type="number"
                label="Listing Fee"
                placeholder="Enter listing fee"
                name="listing_fee"
                value={formData.listing_fee}
                onChange={handleChange}
              />
            </CCol>
            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="Street"
                placeholder="Enter street"
                name="property_street"
                value={formData.property_street}
                onChange={handleChange}
              />
            </CCol>

            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="City"
                placeholder="Enter city"
                name="property_city"
                value={formData.property_city}
                onChange={handleChange}
              />
            </CCol>
            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="State"
                placeholder="Enter state"
                name="property_state"
                value={formData.property_state}
                onChange={handleChange}
              />
            </CCol>

            <CCol sm={6} className="mb-3">
              <CFormInput
                type="text"
                label="Zip Code"
                placeholder="Enter zip code"
                name="property_zip"
                value={formData.property_zip}
                onChange={handleChange}
              />
            </CCol>
            <CCol sm={3} className="mb-3">
              <CFormInput
                type="text"
                label="Latitude"
                placeholder="Enter latitude"
                name="property_lat"
                value={formData.property_lat}
                onChange={handleChange}
              />
            </CCol>
            <CCol sm={3} className="mb-3">
              <CFormInput
                type="text"
                label="Longitude"
                placeholder="Enter longitude"
                name="property_long"
                value={formData.property_long}
                onChange={handleChange}
              />
            </CCol>

            <CCol sm={12} className="mb-3">
              <CFormTextarea
                label="Description"
                rows={3}
                placeholder="Enter property description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </CCol>

            <CCol sm={12} className="mb-3">
              <CFormInput
                type="file"
                label="Property Images"
                name="property_images"
                onChange={handleFileChange}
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
  );
}

export default AddPropertyList;
