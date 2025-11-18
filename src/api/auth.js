const API_BASE = import.meta.env.VITE_API_BASE_URL;
// const API_BASE = "http://localhost:5000/adminapi";
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

const API_BASE_LOCALHOST = import.meta.env.VITE_API_BASE_LOCALHOST_URL;
// const API_BASE_LOCALHOST = "http://localhost:5000/api";

import { data } from "autoprefixer";
import axios from "axios";

// Login function
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
    // ✅ Save both _id and token in localStorage
      throw new Error(errorData.message || "Login failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

  

// Change password function
export const changePassword = async (currentPassword, newPassword) => {
console.log(
  `Current: ${currentPassword} (${typeof currentPassword}), New: ${newPassword} (${typeof newPassword})`
);
  const adminId = localStorage.getItem("adminId");  // ✅ use adminId now
  if (!adminId) {
    throw new Error("Admin ID not found in localStorage");
  }
  try {
    const response = await fetch(`${API_BASE}/${adminId}/password`, {
      method: "PUT", // Use PUT
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to change password");
    }
    return await response.json();
  } catch (error) {
    console.error("Password change error:", error.message);
    throw error;
  }
};
// --------------------GET USER LIST DATA ---------------------------------
export const getUserlistData = async () => {
  try {
        const response = await fetch(`${API_BASE_LOCALHOST}/getuselisting`, {
      method: "GET", // use GET for fetching data
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user list");
    }

    return await response.json(); // returns { status: 1, userlistings: [...] }
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};

//-----------------GET User Details BY ID ---------------------------------------
export const handleGetUserDetailsById = async (id) => {
  try {
      const response = await fetch(`${API_BASE_LOCALHOST}/getuserdetails/${id}`, {
      method: "GET", // use GET for fetching data
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user details");
    }
    return await response.json(); // returns { status: 1, userlistings: [...] }
  } catch (error) {
    console.error("Fetching user details failed:", error);
    throw error;
  }
};


// Approve User by ID
export const handleApproveUserById = async (id) => {
  const payload = {
    user_status: 2,
  };
  const response = await axios.put(
    `${API_BASE_LOCALHOST}/approveuser/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

// Reject User by ID
export const handleRejectUserById = async (id) => {
  const payload = {
    user_status: 3,
  };
  const response = await axios.put(
    `${API_BASE_LOCALHOST}/rejectuser/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

// Update User Details
export const handelUpdateUserDetails = async (data) => {

  try {
    const formData = new FormData();
    formData.append("id", data.id || "");
    formData.append("user_email", data.user_email || "");
    formData.append("user_type_id", data.user_type_id || "");
    formData.append("first_name", data.first_name || "");
    formData.append("last_name", data.last_name || "");
    formData.append("user_phone", data.user_phone || "");
    formData.append("address1", data.address1 || "");
    formData.append("address2", data.address2 || "");
    formData.append("city", data.city || "");
    formData.append("zipcode", data.zipcode || "");
    formData.append("country", data.country || "");
    formData.append("company", data.company || "");

    const response = await axios.post(
      `${API_BASE_LOCALHOST}/updateuserbyadmin`,
      formData,
      {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_TOKEN}`,
          },
        }
    );

    return response.data.data;
  } catch (error) {
    console.error("Update User failed:", error.response?.data || error.message);
    throw error;
  }
};

// Delete User
export const handelDeleteUser = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/deleteuser/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete User failed:", error.response?.data || error.message);
    throw error;
  }
};

//------- Get Property Data Options ----------------
export const handelGetPropertyData = async () => {
  try {
        const response = await axios.get(`${API_BASE_LOCALHOST}/property-data`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });
 return response.data;
  } catch (error) {
    console.error("Fetching property data failed:", error);
    throw error;
  }
};

// Create Property
export const createListing = async (formData, property_images) => {
  try {
    const data = new FormData();
    for (let key in formData) {
      data.append(key, formData[key]);
    }
    if (property_images) {
      data.append("property_images", property_images);
    }

    // 👇 add user_id dynamically (better pass from component if needed)
    data.append("property_added_by_user_id", "68ac198b946c45f283240995");

    const res = await axios.post(
      `${API_BASE_LOCALHOST}/createlisting`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
               Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );

    return res.data; // 👈 return response
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};
// --------------------GET PROPERTYLISTING LIST DATA ---------------------------------
export const getpropertyListing = async () => {
  try {
        const response = await fetch(`${API_BASE_LOCALHOST}/getlisting`, {
      method: "GET", // use GET for fetching data
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user list");
    }
    return await response.json(); // returns { status: 1, userlistings: [...] }
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};



//-----------------GET PROPERTYLISTING ID B   Get single property listing ---------------------------------------
export const handelgetbyId = async (id) => {
  try {
        const response = await fetch(`${API_BASE_LOCALHOST}/getlistingbyid/${id}`, {
      method: "GET", // use GET for fetching data
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user list");
    }
    return await response.json(); // returns { status: 1, userlistings: [...] }
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};
//----------------------------UPDATE THE PROPERTY LIST -------------------------
export const handelupdate = async (id, data) => {
  const formData = new FormData();

  // ✅ Basic fields
  formData.append("property_name", data.propertyName || "");
  formData.append("listing_type", data.listingType || "");
  formData.append("property_location", data.location || "");
  formData.append("listing_fee", data.listingFee || "");
  formData.append("property_street", data.street || "");
  formData.append("property_city", data.city || "");
  formData.append("property_state", data.state || "");
  formData.append("property_zip", data.propertyZip || "");
  formData.append("property_lat", data.propertyLat || "");
  formData.append("property_long", data.propertyLong || "");
  formData.append("description", data.description || "");
  formData.append("property_added_by_user_id", data.propertyAddedByUserId || "");
  formData.append("roomDetails[bedrooms]", data.bedrooms || "");
  formData.append("roomDetails[bathrooms]", data.bathrooms || "");
  formData.append("roomDetails[balcony]", data.balcony || "");
  formData.append("sublocation", data.sublocation || "");
  formData.append("apartment_name", data.apartment || "");
  formData.append("house_number", data.houseNumber || "");
  formData.append("carpetArea", data.carpetArea || "");
  formData.append("furnishingStatus", data.furnishingStatus || "");
  formData.append("items[lights]", data.lights || 0);
  formData.append("items[fans]", data.fans || 0);
  formData.append("items[ac]", data.ac || 0);
  formData.append("items[beds]", data.beds || 0);
  formData.append("items[geyser]", data.geyser || 0);
  formData.append("items[wardrobe]", data.wardrobe || 0);
  formData.append("items[tv]", data.tv || 0);
  formData.append("items[sofa]", data.sofa || false);
  formData.append("items[washingMachine]", data.washingMachine || false);
  formData.append("items[fridge]", data.fridge || false);
  formData.append("items[microwave]", data.microwave || false);
  formData.append("items[chimney]", data.chimney || false);
  formData.append("items[curtains]", data.curtains || false);
  formData.append("items[stove]", data.stove || false);
  formData.append("items[waterPurifier]", data.waterPurifier || false);
  formData.append("items[modularKitchen]", data.modularKitchen || false);
  formData.append("items[diningTable]", data.diningTable || false);
  formData.append("items[exhaustFan]", data.exhaustFan || false);
  formData.append("totalFloors", data.totalFloors || "");
  formData.append("availabilityStatus", data.availabilityStatus || "");
  formData.append("ownership", data.ownership || "");
  formData.append("priceDetails[totalPrice]", data.listingFee || "");
  formData.append("priceDetails[pricePerSqFt]", data.pricePerSqFt || "");
  formData.append("priceDetails[allInclusive]", data.allInclusive || false);
  formData.append("priceDetails[taxAndGovCharges]", data.taxAndGovCharges || false);
  formData.append("priceDetails[negotiable]", data.negotiable || false);
  formData.append("reservedParking[covered]", data.coveredParking || 0);
  formData.append("reservedParking[open]", data.openParking || 0);
  formData.append("featuredListing", data.featuredListing || false);

  // ✅ Already existing images (send as `existing_images`)
  if (data.propertyimages?.length > 0) {
    data.propertyimages.forEach((img) =>
      formData.append("existing_images", img)
    );
  }

  // ✅ New uploaded images (IMPORTANT → match backend field "property_images")
  if (data.newImages?.length > 0) {
    Array.from(data.newImages).forEach((file) =>
      formData.append("property_images", file)
    );
  }

  if (data.keyFeatures?.length > 0) {
    data.keyFeatures.forEach((feature, index) => {
      formData.append("key_features[]", feature); 
    });
  }

  if (data.otherRooms?.length > 0) {
    data.otherRooms.forEach((rooms) => {
      formData.append("otherRooms", rooms); 
    });
  }

  if (data.amenities?.length > 0) {
    data.amenities.forEach((amenitie) => {
      formData.append("amenities", amenitie); 
    });
  }

  const response = await fetch(
    `${API_BASE_LOCALHOST}/updatelisting/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`, // Don't set Content-Type for FormData
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to update property");
  }

  return await response.json();
};




//----------Property listing delete-------------------------------------

export const handeldeletepropertylisting = async (id) => {
  try {
    const response = await fetch(`${API_BASE_LOCALHOST}/deletelisting/${id}`, {
      method: "DELETE", // <-- use uppercase DELETE
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`, // make sure API_TOKEN is valid
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete property");
    }

    return await response.json(); // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error);
    throw error;
  }
};

//-----------------------Add the Amentites data ---------------------------

export const handelamentesdata = async (name) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createamenity`,
    { name }, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};


//------- get Amenities   data      ----------------
export const handelgetamenities = async () => {
  try {
        const response = await axios.get(`${API_BASE_LOCALHOST}/getamenities`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });
 return response.data;
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};

// - ---------------------------Amenities Get single property listing  -----------
export const handelgetbyIdAmenities = async (id) => {
  try {
        const response = await fetch(`${API_BASE_LOCALHOST}/getamenitiesbyid/${id}`, {
      method: "GET", // use GET for fetching data
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user list");
    }
    return await response.json(); // returns { status: 1, userlistings: [...] }
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};

//---------------------update the data amentits -----------------
export const handelupdateamenties = async (id, data) => {
  const payload = {
    name: data.name,
    status: data.status,
  };
  const response = await fetch(`${API_BASE_LOCALHOST}/updateamenities/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`,
    },
    body: JSON.stringify(payload),
  });
        getpropertyListing();

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update property");
  }

  return await response.json();
};

//--------------------------------------DELETE THE AMENTIS ------------------------
export const handeldeleteproaments = async (id) => {
  try {
    const response = await fetch(`${API_BASE_LOCALHOST}/deleteamenity/${id}`, {
      method: "DELETE", // <-- use uppercase DELETE
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`, // make sure API_TOKEN is valid
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete property");
    }
    return await response.json(); // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error);
    throw error;
  }
};

//---------------------------------AA Getproperty Bedrooms ---------------------
export const handelgetbedrooms = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getproperty/bedrooms`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    // Axios automatically parses JSON, so just return response.data
       console.log(response.data)
    return response.data;
 
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};
//---------------Propertyor Bed id    Get single property listing----------------------




//------------------ Createpropertybedroom --------------------

export const handelacreatebedroom = async (bedroom) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createpropertybedroom`,
    { bedroom }, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};

// ✅ Get bedroom by ID (using Axios)
export const handelgetorderbyid = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getPropertyorderbyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};

// ✅ Update bedroom by ID (use Axios instead of fetch for consistency)
export const handelupdatebedrooms = async (id, data) => {
  const payload = {
    bedroom: data.bedroom,
    status: data.status,
  };
  const response = await fetch(`${API_BASE_LOCALHOST}/updatePropertybedroom/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update property");
  }

  return await response.json(); // will contain {status, message, data}
};



///DELETE THE BEDROOMS ------------------
export const handeldeletebedroom = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/deletebedrooms/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );

    // axios automatically throws error for non-2xx, so no need for response.ok
    return response.data; // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error.response?.data || error.message);
    throw error;
  }
};
//--------------------getallpropertytypes------------------------

export const handelgetallpropertytypes = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getallpropertytypes`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    // Axios automatically parses JSON, so just return response.data
       console.log(response.data)
    return response.data;
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};
///--------------------DELETE THE BEDROOMS ------------------
export const handeldeletedeleteproperty = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/deleteproperty/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    // axios automatically throws error for non-2xx, so no need for response.ok
    return response.data; // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error.response?.data || error.message);
    throw error;
  }
};


///--------------ADD THE handelamentesdata ----------------------
export const handelaProType = async (name,description) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createPropertyType`,
    { name,description}, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};




// ✅ Get property by ID (using Axios)
export const handelgettypebyid = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/gettypeidproproperty/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};

// ✅ Update bedroom by ID (use Axios instead of fetch for consistency)
export const handelupdateprotypes = async (id, data) => {
  const payload = {
    name: data.name,
    description: data.description,
  };

  const response = await axios.put(
    `${API_BASE_LOCALHOST}/updatePropertytype/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  // API probably returns { status:1, message:"...", data:{...updatedType} }
  return response.data.data;  // ✅ only return the updated object
};

//----------------GET THE BATHRROMS -------------------

export const handelgetallBathroos = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getallpropertybathrooms`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    // Axios automatically parses JSON, so just return response.data
       console.log(response.data)
    return response.data;
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};


///-------------------add the BATHROOMS 
export const handelAddBathRooms = async (name) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createPropertybathrooms`,
    { name}, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};



///--------------------DELETE THE BEDROOMS ------------------
export const handeldeleteBathrooms = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/deletebathrooms/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    // axios automatically throws error for non-2xx, so no need for response.ok
    return response.data; // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error.response?.data || error.message);
    throw error;
  }
};


// ✅ Get property by ID (using Axios)
export const handelgetBathrooms = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getBathroomsById/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};

// ✅ Update bedroom by ID (use Axios instead of fetch for consistency)
export const handelupdatebathroos = async (id, data) => {
  const payload = {
    name: data.name,
  };

  const response = await axios.put(
    `${API_BASE_LOCALHOST}/updateProperbathroos/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  // API probably returns { status:1, message:"...", data:{...updatedType} }
  return response.data.data;  // ✅ only return the updated object
};


export const handelgetallBalCony = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getAllBalcony`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    // Axios automatically parses JSON, so just return response.data
       console.log(response.data)
    return response.data;
  } catch (error) {
    console.error("Fetching user list failed:", error);
    throw error;
  }
};
//---------------DELETE THE BALCONY ------------------------
export const handeldeletebalcony = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/handeldelet/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    // axios automatically throws error for non-2xx, so no need for response.ok
    return response.data; // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error.response?.data || error.message);
    throw error;
  }
};
//-------------CREATE A BALCONY ------------------------------
// createPropertyBalcon
export const handelAddBathCony = async (name) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createPropertyBalcony`,
    { name}, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};
// ✅ Get property balcony by ID (using Axios)
export const handelgetBalcony = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getbalconyoryidby/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};

// ✅ Update bedroom by ID (use Axios instead of fetch for consistency)
export const handelupdatebalcony = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE_LOCALHOST}/updatebalcony/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  // API probably returns { status:1, message:"...", data:{...updatedType} }
  return response.data.data;  // ✅ only return the updated object
}

//------------------get furnishing  data --------------------------
export const handelgetfurnishing = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getfurnishing`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};


//------------------get furnishing  order by id --------------------------
export const handelgetfurnishingobjectid = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_LOCALHOST}/getpropertyfurnishing/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data; // Axios auto-parses JSON
  } catch (error) {
    console.error("Fetching bedroom by ID failed:", error);
    throw error;
  }
};


// ✅ Update bedroom by ID (use Axios instead of fetch for consistency)
export const handelupdatefurnishing = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE_LOCALHOST}/updatefurnishing/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  // API probably returns { status:1, message:"...", data:{...updatedType} }
  return response.data.data;  // ✅ only return the updated object
}

//---------------- Create furnishing add --------------------
export const handelAddfurnishing = async (name) => {
  const response = await axios.post(
    `${API_BASE_LOCALHOST}/createfurnishing`,
    { name}, // ✅ axios automatically stringifies JSON
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data; // ✅ axios returns JSON in response.data
};

//----------------DELETE THE DATA--------------------

export const handeldeletefurnishing = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_LOCALHOST}/deltefurnishing/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    // axios automatically throws error for non-2xx, so no need for response.ok
    return response.data; // expected { status: 1, message: "Deleted successfully" }
  } catch (error) {
    console.error("Delete property failed:", error.response?.data || error.message);
    throw error;
  }
};


//------------------ Get Power Backup  data --------------------------
export const handleGetPowerBackup = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getpowerbackup`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Power Backup failed:", error);
    throw error;
  }
};


//------------------get Power Backup by id --------------------------
export const handleGetPowerBackupById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getpowerbackupid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Power Backup by ID failed:", error);
    throw error;
  }
};


// Update Power Backup by ID
export const handleUpdatePowerBackup = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updatepowerbackup/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Power Backup --------------------
export const handelAddPowerBackup = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createpowerbackup`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Power Backup--------------------

export const handelDeletePowerBackup = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deletepowerbackup/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Power Backup failed:", error.response?.data || error.message);
    throw error;
  }
};


//------------------ Get Construction Status data --------------------------
export const handleGetConstructionStatus = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getconstructionstatus`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Construction Status failed:", error);
    throw error;
  }
};


//------------------get Construction Status by id --------------------------
export const handleGetConstructionStatusById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getconstructionstatusbyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Construction Status by ID failed:", error);
    throw error;
  }
};


// Update Construction Status by ID
export const handleUpdateConstructionStatus = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updateconstructionstatus/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Construction Status --------------------
export const handelAddConstructionStatus = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createconstructionstatus`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Construction Status--------------------

export const handelDeleteConstructionStatus = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deleteconstructionstatus/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Construction Status failed:", error.response?.data || error.message);
    throw error;
  }
};


//------------------ Get Purchase Type data --------------------------
export const handleGetPurchaseType = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getpurchasetype`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Purchase Type failed:", error);
    throw error;
  }
};


//------------------get Purchase Type by id --------------------------
export const handleGetPurchaseTypeById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getpurchasetypebyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Purchase Type by ID failed:", error);
    throw error;
  }
};


// Update Purchase Type by ID
export const handleUpdatePurchaseType = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updatepurchasetype/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Purchase Type --------------------
export const handelAddPurchaseType = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createpurchasetype`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Purchase Type --------------------

export const handelDeletePurchaseType = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deletepurchasetype/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Purchase Type failed:", error.response?.data || error.message);
    throw error;
  }
};


//------------------ Get Other Rooms data --------------------------
export const handleGetOtherRooms = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getotherrooms`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Other Rooms failed:", error);
    throw error;
  }
};


//------------------get Other Rooms by id --------------------------
export const handleGetOtherRoomsById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getotherroomsbyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Other Rooms by ID failed:", error);
    throw error;
  }
};


// Update Other Rooms by ID
export const handleUpdateOtherRooms = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updateotherrooms/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Other Rooms --------------------
export const handelAddOtherRooms = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createotherrooms`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Other Rooms --------------------

export const handelDeleteOtherRooms = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deleteotherrooms/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Other Rooms failed:", error.response?.data || error.message);
    throw error;
  }
};

//------------------ Get Property Ownership data --------------------------
export const handleGetOwnership = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getallownership`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Property Ownership failed:", error);
    throw error;
  }
};


//------------------get Property Ownership by id --------------------------
export const handleGetOwnershipById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getownershipbyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Property Ownership by ID failed:", error);
    throw error;
  }
};


// Update Property Ownership by ID
export const handleUpdateOwnership = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updateownership/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Ownership --------------------
export const handelAddOwnership = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createownership`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Ownership --------------------

export const handelDeleteOwnership = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deleteownership/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Ownership failed:", error.response?.data || error.message);
    throw error;
  }
};


//------------------ Get Property Age data --------------------------
export const handleGetPropertyAge = async () => {
  try {
    const response = await axios.get(
      `${API_BASE}/getallpropertyage`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Property Age failed:", error);
    throw error;
  }
};


//------------------get Property Age by id --------------------------
export const handleGetPropertyAgeById = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE}/getpropertyagebyid/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Fetching Property Age by ID failed:", error);
    throw error;
  }
};


// Update Property Age by ID
export const handleUpdatePropertyAge = async (id, data) => {
  const payload = {
    name: data.name,
  };
  const response = await axios.put(
    `${API_BASE}/updatepropertyage/${id}`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data.data;
}

//---------------- Create Property Age --------------------
export const handelAddPropertyAge = async (name) => {
  const response = await axios.post(
    `${API_BASE}/createpropertyage`,
    { name},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  return response.data;
};

//----------------DELETE Property Age --------------------

export const handelDeletePropertyAge = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE}/deletepropertyage/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`, // ✅ ensure token is valid
        },
      }
    );
    return response.data; 
  } catch (error) {
    console.error("Delete Property Age failed:", error.response?.data || error.message);
    throw error;
  }
};