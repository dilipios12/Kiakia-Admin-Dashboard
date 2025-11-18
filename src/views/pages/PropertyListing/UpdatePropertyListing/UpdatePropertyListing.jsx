import { cilChevronLeft, cilTrash } from "@coreui/icons";
import { CButton, CCard, CCardBody, CCardHeader, CCol, CForm, CFormCheck, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CListGroup, CListGroupItem, CRow } from "@coreui/react";
import { toast, ToastContainer } from "react-toastify";
import { handelgetbyId, handelGetPropertyData, handelupdate } from "../../../../api/auth";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { State, City } from "country-state-city";
import CIcon from "@coreui/icons-react";

const API_BASE_LOCALHOST = import.meta.env.VITE_API_BASE_LOCALHOST_URL;
// const API_BASE_LOCALHOST = "http://localhost:5000/api";

function UpdatePropertyListing() {

    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [featureInput, setFeatureInput] = useState("");

    const [property, setProperty] = useState({
        listingType: "",
        propertyName: "",
        location: "",
        listingFee: "",
        street: "",
        city: "",
        state: "",
        bedrooms: "",
        bathrooms: "",
        balcony: "",
        apartment: "",
        houseNumber: "",
        sublocation: "",
        carpetArea: "",
        furnishingStatus: "",
        propertyimages: [],
        newImages: [], // frontend selected files
        keyFeatures: [],
        lights: 0,
        fans: 0,
        ac: 0,
        beds: 0,
        geyser: 0,
        wardrobe: 0,
        tv: 0,
        sofa: false,
        washingMachine: false,
        fridge: false,
        microwave: false,
        chimney: false,
        curtains: false,
        stove: false,
        waterPurifier: false,
        modularKitchen: false,
        diningTable: false,
        exhaustFan: false,
        totalFloors: 0,
        availabilityStatus: "",
        ownership: "",
        pricePerSqFt: "",
        allInclusive: false,
        taxAndGovCharges: false,
        negotiable: false,
        description: "",
        coveredParking: 0,
        openParking: 0,
        otherRooms: [],
        amenities: [],
        featuredListing: false,
    });

    const [propertyData, setPropertyData] = useState([]);

    const states = State.getStatesOfCountry("IN");
    const cities = property.state
        ? City.getCitiesOfState("IN", property.state)
        : [];

    useEffect(() => {
        if (!id) { 
            navigate("/user/property/listing");
            return;
        }
        handleOpen();
        handlePropertyData();
    },[id, navigate]);

    const handleOpen = async () => {
        try {
            const data = await handelgetbyId(id);
            if (data?.listing) {
                setProperty({
                    listingType: data.listing.listing_type || "",
                    propertyName: data.listing.property_name || "",
                    location: data.listing.property_location || "",
                    listingFee: data.listing.listing_fee || "",
                    street: data.listing.property_street || "",
                    city: data.listing.property_city || "",
                    state: data.listing.property_state || "",
                    bedrooms: data.listing.roomDetails.bedrooms || 0,
                    bathrooms: data.listing.roomDetails.bathrooms || 0,
                    balcony: data.listing.roomDetails.balcony || 0,
                    propertyimages: data.listing.property_images || [],
                    newImages: [],
                    keyFeatures: data.listing.key_features || [],
                    apartment: data.listing.apartment_name || "",
                    houseNumber: data.listing.house_number || "",
                    sublocation: data.listing.sublocation || "",
                    carpetArea: data.listing.carpetArea || "",
                    furnishingStatus: data.listing.furnishingStatus || "",
                    lights: data.listing.items.lights.count || 0,
                    fans: data.listing.items.fans.count || 0,
                    ac: data.listing.items.ac.count || 0,
                    beds: data.listing.items.beds.count || 0,
                    geyser: data.listing.items.geyser.count || 0,
                    wardrobe: data.listing.items.wardrobe.count || 0,
                    tv: data.listing.items.tv.count || 0,
                    sofa: data.listing.items.sofa.available || false,
                    washingMachine: data.listing.items.washingMachine.available || false,
                    fridge: data.listing.items.fridge.available || false,
                    microwave: data.listing.items.microwave.available || false,
                    chimney: data.listing.items.chimney.available || false,
                    curtains: data.listing.items.curtains.available || false,
                    stove: data.listing.items.stove.available || false,
                    waterPurifier: data.listing.items.waterPurifier.available || false,
                    modularKitchen: data.listing.items.modularKitchen.available || false,
                    diningTable: data.listing.items.diningTable.available || false,
                    exhaustFan: data.listing.items.exhaustFan.available || false,
                    totalFloors: data.listing.totalFloors || "",
                    availabilityStatus: data.listing.availabilityStatus || "",
                    ownership: data.listing.ownership || "",
                    pricePerSqFt: data.listing.pricePerSqFt || "",
                    allInclusive: data.listing.priceDetails.allInclusive || false,
                    taxAndGovCharges: data.listing.priceDetails.taxAndGovCharges || false,
                    negotiable: data.listing.priceDetails.negotiable || false,
                    description: data.listing.description || "",
                    coveredParking: data.listing.reservedParking.covered || 0,
                    openParking: data.listing.reservedParking.open || 0,
                    otherRooms: data.listing.otherRooms || [],
                    featuredListing: data.listing.featuredListing || false,
                });

                if (data?.listing?.amenities) {
                    const selectedNames = data.listing.amenities.map((a) => a.name);
                    setProperty((prev) => ({ ...prev, amenities: selectedNames }));
                }
            }
        } catch (error) {
            console.error("Error fetching property:", error);
            navigate("/user/property/listing");
        }
    };

    // handle get property data options
    const handlePropertyData = async () => {
        try {
            const data = await handelGetPropertyData();
            if (data?.data) {
                setPropertyData(data.data);
            }
        } catch (error) {
            console.error("Error fetching property data:", error);
        } finally {
            setLoading(false);
        }
    };

    // handle Update property
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const updatedListing = await handelupdate(id, property);
            toast.success("Property updated successfully!");
            if (updatedListing) {
                navigate("/user/property/listing");
            }
        } catch (error) {
            toast.error("Error updating property");
            console.error("Error updating property:", error);
        }
    }

    // ✅ Input change handler
    const handleChange = (e) => {
        const { name, value, type, dataset } = e.target;
        setProperty((prev) => ({ ...prev, [name]: type === "checkbox" ? value === 'true' ? false : true : dataset.int === 'true' ? parseInt(value) : value }));
    };

    // handle Other Rooms change
    const handleOtherRoomsChange = (e) => {
        const { value, checked } = e.target;

        setProperty((prev) => {
            if (checked) {
                return { ...prev, otherRooms: [...prev.otherRooms, value] };
            } else {
                return {
                    ...prev,
                    otherRooms: prev.otherRooms.filter((item) => item !== value),
                };
            }
        });
    };

    // handle Amenities change
    const handleAmenitiesChange = (e) => {
        const { value, checked } = e.target;

        setProperty((prev) => {
            if (checked) {
                return { ...prev, amenities: [...prev.amenities, value] };
            } else {
                return {
                    ...prev,
                    amenities: prev.amenities.filter((item) => item !== value),
                };
            }
        });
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

    // Add new feature
  const handleAddFeature = () => {
    if (featureInput.trim() === "") return;

        setProperty((prev) => ({
            ...prev,
            keyFeatures: [...prev.keyFeatures, featureInput.trim()],
            }));

        setFeatureInput("");
    };

    // Remove a feature by index
    const handleRemoveFeature = (index) => {
        setProperty((prev) => ({
            ...prev,
            keyFeatures: prev.keyFeatures.filter((_, i) => i !== index),
        }));
    };

    if (loading) return <p>Loading property data ...</p>;

    return(
        <CCard>
            <CCardHeader>
                <div className="row align-items-center">
                    <div className="col-9">
                        <h4 className="mb-0">Update Property</h4>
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
                            <CFormLabel htmlFor="propertyName">Property Name</CFormLabel>
                            <CFormInput
                                type="text"
                                name="propertyName"
                                id="propertyName"
                                value={property.propertyName}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />
                            {/* type */}
                            <CFormLabel htmlFor="listingType">Type</CFormLabel>
                            <CFormSelect
                                name="listingType"
                                id="listingType"
                                value={property.listingType}
                                onChange={handleChange}
                                disabled={!property.listingType}
                                className="mb-2"
                                required
                            >
                                <option value="">Select Type</option>
                                <option value={"Sell"}>Sell</option>
                                <option value={"Rent"}>Rent</option>
                                <option value={"PG"}>PG</option>
                            </CFormSelect>
                            
                            <p className="mt-4 mb-2"><b>Property Location</b></p>
                            <CFormLabel htmlFor="location">Location</CFormLabel>
                            <CFormInput
                                type="text"
                                name="location"
                                id="location"
                                value={property.location}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />

                            <CFormLabel htmlFor="street">Street</CFormLabel>
                            <CFormInput
                                type="text"
                                name="street"
                                id="street"
                                value={property.street}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />
                    
                            {/* State */}
                            <CFormLabel htmlFor="state">State</CFormLabel>
                            <CFormInput
                                type="text"
                                name="state"
                                id="state"
                                value={property.state}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />
                    
                            {/* City */}
                            <CFormLabel htmlFor="city">City</CFormLabel>
                            <CFormInput
                                type="text"
                                name="city"
                                id="city"
                                value={property.city}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />

                            {/* Subloaction */}
                            <CFormLabel htmlFor="sublocation">Sublocation</CFormLabel>
                            <CFormInput
                                type="text"
                                name="sublocation"
                                id="sublocation"
                                value={property.sublocation}
                                onChange={handleChange}
                                className="mb-2"
                            />

                            {/* Apartment */}
                            <CFormLabel htmlFor="apartment">Apartment & Society</CFormLabel>
                            <CFormInput
                                type="text"
                                name="apartment"
                                id="apartment"
                                value={property.apartment}
                                onChange={handleChange}
                                className="mb-2"
                                required
                            />

                            {/* House Number */}
                            <CFormLabel htmlFor="houseNumber">House Number</CFormLabel>
                            <CFormInput
                                type="text"
                                name="houseNumber"
                                id="houseNumber"
                                value={property.houseNumber}
                                onChange={handleChange}
                                className="mb-2"
                            />

                            <p className="mt-4 mb-2"><b>Add Room Details</b></p>
                            <div className="mb-2">
                                <p className="mb-2">No. of Bedrooms</p>
                                {propertyData?.bedrooms && propertyData.bedrooms.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="bedrooms"
                                        value={parseInt(opt.bedroom)}
                                        label={parseInt(opt.bedroom)}
                                        checked={property.bedrooms === parseInt(opt.bedroom)}
                                        onChange={handleChange}
                                        data-int={true}
                                        inline 
                                    />
                                ))}
                            </div>

                            <div className="mb-2">
                                <p className="mb-2">No. of Bathrooms</p>
                                {propertyData?.bathrooms && propertyData.bathrooms.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="bathrooms"
                                        value={parseInt(opt.name)}
                                        label={parseInt(opt.name)}
                                        checked={property.bathrooms === parseInt(opt.name)}
                                        onChange={handleChange}
                                        data-int={true}
                                        inline 
                                    />
                                ))}
                            </div>

                            <div className="mb-2">
                                <p className="mb-2">No. of Balcony</p>
                                {propertyData?.balconies && propertyData.balconies.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="balcony"
                                        value={parseInt(opt.name)}
                                        label={parseInt(opt.name)}
                                        checked={property.balcony === parseInt(opt.name)}
                                        onChange={handleChange}
                                        data-int={true}
                                        inline 
                                    />
                                ))}
                            </div>

                            <p className="mt-4 mb-2"><b>Area Details</b></p>
                            <CFormLabel htmlFor="carpetArea">Carpet Area</CFormLabel>
                            <CFormInput
                                type="text"
                                name="carpetArea"
                                id="carpetArea"
                                value={property.carpetArea}
                                onChange={handleChange}
                                className="mb-2"
                            />

                            <div className="mb-2">
                                <p className="mb-2"><b>Furnishing Status</b></p>
                                {propertyData?.furnishings && propertyData.furnishings.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="furnishingStatus"
                                        value={opt.name}
                                        label={opt.name}
                                        checked={property.furnishingStatus === opt.name}
                                        onChange={handleChange}
                                        inline 
                                    />
                                ))}
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="lights">Light</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="lights"
                                        id="lights"
                                        value={property.lights}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>

                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="fans">Fans</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="fans"
                                        id="fans"
                                        value={property.fans}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="ac">AC</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="ac"
                                        id="ac"
                                        value={property.ac}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>

                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="tv">TV</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="tv"
                                        id="tv"
                                        value={property.tv}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="beds">Beds</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="beds"
                                        id="beds"
                                        value={property.beds}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>

                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="wardrobe">Wardrobe</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="wardrobe"
                                        id="wardrobe"
                                        value={property.wardrobe}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormLabel htmlFor="geyser">Geyser</CFormLabel>
                                    <CFormInput
                                        type="number"
                                        name="geyser"
                                        id="geyser"
                                        value={property.geyser}
                                        onChange={handleChange}
                                        className="mb-2"
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="sofa"
                                        value={property.sofa}
                                        label={"Sofa"}
                                        checked={property.sofa}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="washingMachine"
                                        value={property.washingMachine}
                                        label={"Washing Machine"}
                                        checked={property.washingMachine}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="stove"
                                        value={property.stove}
                                        label={"Stove"}
                                        checked={property.stove}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="fridge"
                                        value={property.fridge}
                                        label={"Fridge"}
                                        checked={property.fridge}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="waterPurifier"
                                        value={property.waterPurifier}
                                        label={"Water Purifier"}
                                        checked={property.waterPurifier}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="microwave"
                                        value={property.microwave}
                                        label={"Microwave"}
                                        checked={property.microwave}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="modularKitchen"
                                        value={property.modularKitchen}
                                        label={"Modular Kitchen"}
                                        checked={property.modularKitchen}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="chimney"
                                        value={property.chimney}
                                        label={"Chimney"}
                                        checked={property.chimney}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="diningTable"
                                        value={property.diningTable}
                                        label={"Dining Table"}
                                        checked={property.diningTable}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <div className="mb-2 d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="curtains"
                                        value={property.curtains}
                                        label={"Curtains"}
                                        checked={property.curtains}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="exhaustFan"
                                        value={property.exhaustFan}
                                        label={"Exhaust Fan"}
                                        checked={property.exhaustFan}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <p className="mb-2"><b>Floor Details</b></p>

                            <CFormLabel htmlFor="totalFloors">Number of Floor</CFormLabel>
                            <CFormInput
                                type="text"
                                name="totalFloors"
                                id="totalFloors"
                                value={property.totalFloors}
                                onChange={handleChange}
                                className="mb-2"
                            />

                            <div className="mb-2">
                                <p className="mb-2"><b>Availability Status</b></p>
                                {propertyData?.constructionStatus && propertyData.constructionStatus.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="availabilityStatus"
                                        value={opt.name}
                                        label={opt.name}
                                        checked={property.availabilityStatus === opt.name}
                                        onChange={handleChange}
                                        inline 
                                    />
                                ))}
                            </div>

                            <div className="mb-2">
                                <p className="mb-2"><b>Ownership</b></p>
                                {propertyData?.ownership && propertyData.ownership.map((opt) => (
                                    <CFormCheck
                                        key={opt._id}
                                        type="radio"
                                        name="ownership"
                                        value={opt.name}
                                        label={opt.name}
                                        checked={property.ownership === opt.name}
                                        onChange={handleChange}
                                        inline 
                                    />
                                ))}
                            </div>

                            <p className="mb-2"><b>Price Details</b></p>
                            <div className="mb-2 d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormInput
                                        type="text"
                                        name="listingFee"
                                        id="listingFee"
                                        value={property.listingFee}
                                        onChange={handleChange}
                                        className="mb-2"
                                        placeholder="₦ 1500000"
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormInput
                                        type="text"
                                        name="pricePerSqFt"
                                        id="pricePerSqFt"
                                        value={property.pricePerSqFt}
                                        onChange={handleChange}
                                        className="mb-2"
                                        placeholder="1500 per sq.ft."
                                    />
                                </div>
                            </div>

                            <div className="d-flex gap-4 mb-2">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="allInclusive"
                                        value={property.allInclusive}
                                        label={"All Inclusive Price ?"}
                                        checked={property.allInclusive}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="taxAndGovCharges"
                                        value={property.taxAndGovCharges}
                                        label={"Tax and Govt. Charges Exclusive"}
                                        checked={property.taxAndGovCharges}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>
                            <div className="mb-2 d-flex gap-4">
                                <div className="d-flex gap-2 align-items-center w-50">
                                    <CFormCheck
                                        type="checkbox"
                                        name="negotiable"
                                        value={property.negotiable}
                                        label={"Price Negotiable"}
                                        checked={property.negotiable}
                                        onChange={handleChange}
                                        inline 
                                    />
                                </div>
                            </div>

                            <p className="mb-2"><b>What Makes Your Property Unique</b></p>
                            <CFormTextarea
                                id="description"
                                name="description"
                                rows={5}
                                value={property.description}
                                onChange={handleChange}
                                text="Minimum 30 Characters Required"
                                required
                                maxLength={5000}
                            ></CFormTextarea>
                            
                        </CCol>
                    
                        {/* Image Upload + Preview */}
                        <CCol sm={6}>
                            <p className="fw-bold mb-2">Property Images</p>
                            <div className="d-flex flex-wrap gap-2 mb-3">
                                {/* 🔹 Old Images */}
                                {Array.isArray(property.propertyimages) &&
                                    property.propertyimages.map((img, index) => (
                                        <div key={`old-${index}`} style={{ position: "relative" }}>
                                            <img
                                                src={`${API_BASE_LOCALHOST}/propertylisting/images/${img}`}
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
                                                    fontSize: "12px",
                                                }}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))
                                }
                    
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
                                    ))
                                }
                            </div>
                    
                            {/* ✅ Upload new images */}
                            <CFormInput
                                type="file"
                                name="property_images"
                                multiple
                                onChange={handleFileChange}
                            />

                            {/* Other Rooms */}
                            <p className="mt-4 mb-2"><b>Other Rooms</b></p>

                            {propertyData?.otherRooms && propertyData.otherRooms.map((rooms) => (
                                <CFormCheck
                                    key={rooms._id}
                                    type="checkbox"
                                    label={rooms.name}
                                    value={rooms.name}
                                    checked={property.otherRooms.includes(rooms.name)}
                                    onChange={handleOtherRoomsChange}
                                    inline
                                />
                            ))}

                            {/* Parking */}
                            <p className="mt-4 mb-2"><b>Reserved Parking</b></p>
                            <div className="d-flex gap-2 align-items-center">
                                <CFormLabel htmlFor="coveredParking" className="w-50">Covered Parking</CFormLabel>
                                <CFormInput
                                    type="number"
                                    name="coveredParking"
                                    id="coveredParking"
                                    value={property.coveredParking}
                                    onChange={handleChange}
                                    className="mb-2"
                                />
                            </div>

                            {/* Amenities */}
                            <p className="mt-4 mb-2"><b>Amenities</b></p>

                            {propertyData?.amenities && propertyData.amenities.map((amenitie) => (
                                <CFormCheck
                                    key={amenitie._id}
                                    type="checkbox"
                                    label={amenitie.name}
                                    value={amenitie.name}
                                    checked={property.amenities.includes(amenitie.name)}
                                    onChange={handleAmenitiesChange}
                                    inline
                                />
                            ))}

                            <div className="d-flex gap-2 align-items-center">
                                <CFormLabel htmlFor="openParking" className="w-50">Open Parking</CFormLabel>
                                <CFormInput
                                    type="number"
                                    name="openParking"
                                    id="openParking"
                                    value={property.openParking}
                                    onChange={handleChange}
                                    className="mb-2"
                                />
                            </div>

                            {/* Key Features */}
                            <div className="mt-4 mb-3">
                                <p className="fw-bold mb-2">Key Features</p>
                                <CRow className="align-items-center mb-2">
                                    <CCol md={7}>
                                        <CFormInput
                                            type="text"
                                            name="add_feature"
                                            placeholder="Add a feature"
                                            value={featureInput}
                                            onChange={(e) => setFeatureInput(e.target.value)}
                                        />
                                    </CCol>
                                    <CCol md={5}>
                                        <CButton color="primary" type="button" onClick={handleAddFeature}>
                                            Add Feature
                                        </CButton>
                                    </CCol>
                                </CRow>

                                {/* Display features as badges */}
                                <CListGroup>
                                    {property.keyFeatures.map((feature, index) => (
                                        <CListGroupItem key={index} className="d-flex gap-2 justify-content-between">
                                            {feature} 
                                            <span
                                                style={{ cursor: "pointer", color: "red" }}
                                                onClick={() => handleRemoveFeature(index)}
                                            >
                                                <CIcon icon={cilTrash} />
                                            </span>
                                        </CListGroupItem>
                                    ))}
                                </CListGroup>
                            </div>
                            
                            {/* Featured Listing */}
                            <div className="mt-4 mb-3">
                                <p className="fw-bold mb-2">Is Featured Listing?</p>
                                <CFormCheck
                                    type="checkbox"
                                    name="featuredListing"
                                    value={property.featuredListing}
                                    label={"Featured Listing"}
                                    checked={property.featuredListing}
                                    onChange={handleChange}
                                    inline 
                                />
                            </div>

                        </CCol>
                    </CRow>
                    <CRow >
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

export default UpdatePropertyListing;