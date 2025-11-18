import React, { useEffect, useState } from "react";
import {
  CCard,
  CCardHeader,
  CCardBody,
  CButton,
  CBadge
} from "@coreui/react";

import { handelgetamenities, handeldeleteproaments } from "../../../api/auth";
import AmenitiesModal from "./AmenitiesModal/AmenitiesModal";
import DeleteConfirmation from "../DeleteOrder/DeleteOrder";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Amenities() {
  const navigate = useNavigate();
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  useEffect(() => {
    fetchAmenities();
  }, []);

  const fetchAmenities = async () => {
    try {
      const data = await handelgetamenities();
      setAmenities(data.data || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };
  // Update property row after editing
  const handleRefreshRow = (updatedListing) => {
    setAmenities((prev) =>
      prev.map((item) => (item._id === updatedListing._id ? updatedListing : item))
    );
  };

  // Open modal with selected ID
  const openDeleteModal = (id) => {
    console.log(id);
    setDeleteId(id);
    setVisible(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      const data = await handeldeleteproaments(deleteId);
      toast.success("Deleted successfully!");
      setAmenities((prev) => prev.filter((item) => item._id !== deleteId)); // remove from UI
      setVisible(false);
      setDeleteId(null);
      fetchAmenities();
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Failed to delete property");
    }
  };


  if (loading) return <p>Loading properties...</p>;
  return (
    <CCard >   
         <CCardHeader className="font-weight-bold">
        <div className="row align-items-center">
          <div className="col-12 col-md-8 mb-2 mb-md-0">Amenities</div>
          <div className="col-12 col-md-4 text-md-end text-center">
            <CButton color="primary" className="position-relative" onClick={() => navigate("/user/add/amenities")}>
              Add Amenities
              <CBadge color="danger" position="top-end" shape="rounded-pill">
                {amenities.length}+ <span className="visually-hidden">unread messages</span>
              </CBadge>
            </CButton>

          </div>
        </div>
      </CCardHeader>
      <CCardBody>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light ">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Amenity</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {amenities.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>
                    {String(item.status) === "1" ? "Enabled" : String(item.status) === "0" ? "Disabled" : ""}
                  </td>
                  <td className="">
                    <div className="d-flex flex-column flex-md-row gap-2">


                      <CButton
                        size="sm"
                        color="danger"
                        onClick={() => openDeleteModal(item._id)}
                      >
                        Delete
                      </CButton>


                      <AmenitiesModal id={item._id} refreshData={handleRefreshRow} />
                    </div>
                  </td>

                </tr>
              ))
              }


            </tbody>
          </table>
        </div>
        <DeleteConfirmation
          visible={visible}
          hideModal={() => setVisible(false)}
          confirmDelete={confirmDelete}
          message="Want to delete this Amenities?"
        />
        <ToastContainer />
      </CCardBody>

    </CCard>
  );
}

export default Amenities;
