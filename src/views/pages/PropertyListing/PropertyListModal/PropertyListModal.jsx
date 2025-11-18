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
  CFormSelect,
  CCol,
  CRow,
  CContainer,
} from "@coreui/react";
import { handelgetbyId, handelupdate } from "../../../../api/auth";
import { ToastContainer, toast } from "react-toastify";
import { State, City } from "country-state-city";

function PropertyListModal({ id, refreshData }) {
  const [visible, setVisible] = useState(false);
  const [property, setProperty] = useState({
    propertyName: "",
    location: "",
    listingFee: "",
    street: "",
    city: "",
    state: "",
    propertyimages: [], // old images (DB se)
    newImages: [], // frontend selected files
  });

  const states = State.getStatesOfCountry("IN");
  const cities = property.state
    ? City.getCitiesOfState("IN", property.state)
    : [];

  // ✅ Modal open hone pe data fetch
  const handleOpen = async () => {
    setVisible(true);
    try {
      const data = await handelgetbyId(id);
      if (data?.listing) {
        setProperty({
          propertyName: data.listing.property_name || "",
          location: data.listing.property_location || "",
          listingFee: data.listing.listing_fee || "",
          street: data.listing.property_street || "",
          city: data.listing.property_city || "",
          state: data.listing.property_state || "",
          propertyimages: data.listing.property_images || [],
          newImages: [],
        });
      }
    } catch (error) {
      console.error("Error fetching property:", error);
    }
  };

  // ✅ Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProperty((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle file select
  const handleFileChange = (e) => {
    setProperty((prev) => ({
      ...prev,
      newImages: [...e.target.files],
    }));
  };

  // ✅ Remove old image
  const handleRemoveOldImage = (index) => {
    const updated = [...property.propertyimages];
    updated.splice(index, 1);
    setProperty({ ...property, propertyimages: updated });
  };

  // ✅ Remove new image
  const handleRemoveNewImage = (index) => {
    const updated = [...property.newImages];
    updated.splice(index, 1);
    setProperty({ ...property, newImages: updated });
  };

  // ✅ Update function
  const handleUpdate = async () => {
    try {
      const updatedListing = await handelupdate(id, property);
      toast.success("Property updated successfully!");
      setVisible(false);
      if (refreshData && updatedListing) {
        refreshData(updatedListing);
      }
    } catch (error) {
      toast.error("Error updating property");
      console.error("Error updating property:", error);
    }
  };

  return (
    <CCard className="border-0 shadow-none bg-transparent">
      <CButton size="sm" color="primary" onClick={handleOpen}>
        Update
      </CButton>

      <CModal
        size="lg"
        visible={visible}
        onClose={() => setVisible(false)}
        aria-labelledby="updateUserModal"
        alignment="center"
        backdrop="static"
        keyboard={false}
      >
        <CModalHeader className="bg-primary text-white">
          <CModalTitle id="updateUserModal" className="fw-bold">
            Update Property List
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          <CContainer>
            <CForm>
              <CRow>
                <CCol sm={6} className="mb-3">
                  <CFormInput
                    type="text"
                    name="propertyName"
                    label="Property Name"
                    value={property.propertyName}
                    onChange={handleChange}
                  />
                  <CFormInput
                    type="text"
                    name="location"
                    label="Location"
                    value={property.location}
                    onChange={handleChange}
                  />
                  <CFormInput
                    type="text"
                    name="listingFee"
                    label="Listing Fee"
                    value={property.listingFee}
                    onChange={handleChange}
                  />
                  <CFormInput
                    type="text"
                    name="street"
                    label="Street"
                    value={property.street}
                    onChange={handleChange}
                  />

                  {/* State Select */}
                  <CFormSelect
                    label="State"
                    name="state"
                    value={property.state}
                    onChange={(e) =>
                      setProperty((prev) => ({
                        ...prev,
                        state: e.target.value,
                        city: "",
                      }))
                    }
                  >
                    <option value="">Select State</option>
                    {states.map((s) => (
                      <option key={s.isoCode} value={s.isoCode}>
                        {s.name}
                      </option>
                    ))}
                  </CFormSelect>

                  {/* City Select */}
                  <CFormSelect
                    label="City"
                    name="city"
                    value={property.city}
                    onChange={handleChange}
                    disabled={!property.state}
                  >
                    <option value="">Select City</option>
                    {cities.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>

                {/* Image Upload + Preview */}
                <CCol sm={6}>
                  <label className="fw-bold mb-2">Property Images</label>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {/* 🔹 Old Images */}
                    {Array.isArray(property.propertyimages) &&
                      property.propertyimages.map((img, index) => (
                        <div key={`old-${index}`} style={{ position: "relative" }}>
                          <img
                            src={`http://localhost:5000/propertylisting/images/${img}`}
                            alt={`property-${index}`}
                            style={{
                              width: "100px",
                              height: "100px",
                              objectFit: "cover",
                              borderRadius: "8px",
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveOldImage(index)}
                            style={{
                              position: "absolute",
                              top: "5px",
                              right: "5px",
                              background: "red",
                              color: "white",
                              border: "none",
                              borderRadius: "50%",
                              width: "20px",
                              height: "20px",
                              cursor: "pointer",
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}

                    {/* 🔹 New Selected Images */}
                    {property.newImages &&
                      Array.from(property.newImages).map((file, index) => (
                        <div key={`new-${index}`} style={{ position: "relative" }}>
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`new-${index}`}
                            style={{
                              width: "100px",
                              height: "100px",
                              objectFit: "cover",
                              borderRadius: "8px",
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveNewImage(index)}
                            style={{
                              position: "absolute",
                              top: "5px",
                              right: "5px",
                              background: "red",
                              color: "white",
                              border: "none",
                              borderRadius: "70%",
                              width: "20px",
                              height: "20px",
                              cursor: "pointer",
                            }}
                          >
                          <span style={{height:"10px"}}>x</span>  
                          </button>
                        </div>
                      ))}
                  </div>

                  {/* ✅ Upload new images */}
                  <CFormInput
                    type="file"
                    name="property_images"
                    multiple
                    onChange={handleFileChange}
                  />
                </CCol>
              </CRow>
            </CForm>
          </CContainer>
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

export default PropertyListModal;



