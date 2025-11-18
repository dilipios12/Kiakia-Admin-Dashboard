import React, { useEffect, useState } from "react";
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CBadge
} from "@coreui/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Viewer from "viewerjs";
import "viewerjs/dist/viewer.css";

import PropertyListModal from "./PropertyListModal/PropertyListModal";
import {
  getpropertyListing,
  handeldeletepropertylisting
} from "../../../api/auth/";
import DeleteConfirmation from "../DeleteOrder/DeleteOrder";
import { ImCamera } from "react-icons/im";
import { useNavigate } from "react-router-dom";

const API_BASE_LOCALHOST=import.meta.env.VITE_API_BASE_LOCALHOST_URL;

function PropertyListing() {
  const navigate = useNavigate();
  const [property, setProperty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchProperty();
  }, []);

  const fetchProperty = async () => {
    try {
      const data = await getpropertyListing();
      setProperty(data.listings || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Attach Viewer.js when properties are loaded
  useEffect(() => {
    if (property.length > 0) {
      property.forEach((item) => {
        const gallery = document.getElementById(`images-${item._id}`);
        if (gallery) {
          new Viewer(gallery, {
            toolbar: true,
            navbar: true,
            title: true,
            movable: true,
            scalable: true,
            fullscreen: true,
            loading: true
          });
        }
      });
    }
  }, [property]);

  // Open modal with selected ID
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setVisible(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await handeldeletepropertylisting(deleteId);
      toast.success("Property deleted successfully!");
      setProperty((prev) => prev.filter((item) => item._id !== deleteId));
      setVisible(false);
      setDeleteId(null);
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Failed to delete property");
    }
  };

  // Update property row after editing
  const handleRefreshRow = (updatedListing) => {
    setProperty((prev) =>
      prev.map((item) => (item._id === updatedListing._id ? updatedListing : item))
    );
  };

  if (loading) return <p>Loading properties...</p>;

  return (
    <CCard>
      <CCardHeader className="font-weight-bold">
        <div className="row align-items-center">
          <div className="col-12 col-md-8 mb-2 mb-md-0">Property / Listing</div>
          <div className="col-12 col-md-4 text-md-end text-center">
            <CButton
              color="primary"
              className="position-relative"
              onClick={() => navigate("/user/addproperty/list")}
            >
              Add Property
              <CBadge color="danger" position="top-end" shape="rounded-pill">
                {property.length}+ <span className="visually-hidden">unread</span>
              </CBadge>
            </CButton>
          </div>
        </div>
      </CCardHeader>

      <CCardBody>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Thumbnail</th>
                <th>Title</th>
                <th>Owner/Agent</th>
                <th>Type</th>
                <th>Location</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {property.map((item, index) =>
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>
                    {/* 1 thumbnail show */}
                    <div
                      id={`images-${item._id}`}
                      style={{
                        display: "flex",
                        gap: "5px",
                        flexWrap: "wrap",
                      }}
                    >
                      {item.property_images.length > 0 && (
                        <img
                          src={`${API_BASE_LOCALHOST}/propertylisting/images/${item.property_images[0]}`}
                          alt="property-thumbnail"
                          style={{
                            width: "150px",
                            height: "100px",
                            objectFit: "cover",
                            cursor: "pointer",
                            borderRadius: "4px",
                          }}
                        />
                      )}

                      {/* ✅ Hidden full gallery (Viewer.js access करेगा) */}
                      {item.property_images.map((img, i) => (
                        <img
                          key={i}
                          src={`${API_BASE_LOCALHOST}/propertylisting/images/${img}`}
                          alt={`property-${i}`}
                          style={{ display: "none" }}
                        />
                      ))}
                    </div>
                  </td>
                  <td>{item.property_name}</td>
                  <td>{item.property_added_by_user_id?.first_name}</td>
                  <td>{item.listing_type}</td>
                  <td>{item.property_location}</td>
                  <td>₦{item.listing_fee}</td>
                  <td className="text-center">
                    <div className="d-flex flex-column flex-md-row gap-2 justify-content-center">
                      <CButton
                        size="sm"
                        color="danger"
                        onClick={() => openDeleteModal(item._id)}
                      >
                        Delete
                      </CButton>
                      <CButton
                        size="sm"
                        color="primary"
                        onClick={() => navigate(`/user/update/property/${item._id}`)}
                      >
                        Edit
                      </CButton>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Delete Confirmation Modal */}
          <DeleteConfirmation
            visible={visible}
            hideModal={() => setVisible(false)}
            confirmDelete={confirmDelete}
            message="Do you want to delete this property?"
          />
          <ToastContainer />
        </div>
      </CCardBody>
    </CCard>
  );
}

export default PropertyListing;




  

