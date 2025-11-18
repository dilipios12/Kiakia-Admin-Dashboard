import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
} from '@coreui/react'
import UserlistModal from './UserListModal/UserListModal';
import { ToastContainer, toast } from 'react-toastify';
import { getUserlistData, handelDeleteUser, handleApproveUserById, handleRejectUserById } from "../../../api/auth"; // adjust the path
import CIcon from '@coreui/icons-react';
import { cilBan, cilCheckCircle, cilTrash } from '@coreui/icons';
import DeleteConfirmation from '../DeleteOrder/DeleteOrder';

function UserListing() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [])

  const fetchUsers = async () => {
    try {
      const data = await getUserlistData();
      setUsers(data.userlistings || []); // use userlistings from API
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Approve User
  const handleApproveUser = async (id) => {
    try {
      const data = await handleApproveUserById(id);
      toast.success("User Approved successfully!");
      fetchUsers();
    } catch (error) {
      console.error("Error Approve user:", error);
      toast.error("Failed to approve user!");
    }
  };

  // handle Reject User
  const handleRejectUser = async (id) => {
    try {
      const data = await handleRejectUserById(id);
      toast.success("User Rejected!");
      fetchUsers();
    } catch (error) {
      console.error("Error Reject user:", error);
      toast.error("Failed to reject user!");
    }
  }
  
  // Open modal with selected ID
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setVisible(true);
  };
  
  // Confirm delete
  const confirmDelete = async () => {
    try {
      await handelDeleteUser(deleteId);
      toast.success("User deleted successfully!");
      setUsers((prev) => prev.filter((item) => item._id !== deleteId));
      setVisible(false);
      setDeleteId(null);
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Failed to delete user");
    }
  };

  const handleRefreshRow = (updatedUser) => {
    setUsers((prev) =>
      prev.map((item) => (item._id === updatedUser._id ? updatedUser : item))
    );
  };
  
  if (loading) return <p>Loading users...</p>;

  return (
    <CCard className="mb-4 shadow-sm">
      <CCardHeader className="fw-bold">Users / List</CCardHeader>
      <CCardBody>
        {/* Responsive Table */}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light text-uppercase">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Contact</th>
                <th scope="col">Status</th>
                <th scope="col" className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.user_name}</td>
                  <td>{item.user_email}</td>
                  <td>{item.user_phone}</td>
                  <td>{item.user_status === 2 ? "Verified" : item.user_status === 3 ? "Rejected" : item.user_status === 1 ? "Pending" : "Disabled"}</td>

                  <td className="text-center">
                    <div className="d-flex flex-column flex-md-row gap-2 justify-content-center">
                      {item.user_status === 2 ?
                        <CButton size="sm" color="danger" onClick={() => handleRejectUser(item._id)}>
                          <CIcon icon={cilBan} /> Reject
                        </CButton>
                      : item.user_status === 3 ?
                        <CButton size="sm" color="success" onClick={() => handleApproveUser(item._id)}>
                          <CIcon icon={cilCheckCircle} /> Verify
                        </CButton>
                      :
                        <>
                          <CButton size="sm" color="success" onClick={() => handleApproveUser(item._id)}>
                            <CIcon icon={cilCheckCircle} /> Verify
                          </CButton>
                          <CButton size="sm" color="danger" onClick={() => handleRejectUser(item._id)}>
                            <CIcon icon={cilBan} /> Reject
                          </CButton>
                        </>
                      }
                      
                      <UserlistModal id={item._id} refreshData={handleRefreshRow} />
                      <CButton size="sm" color="danger" onClick={() => openDeleteModal(item._id)}><CIcon icon={cilTrash} /></CButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Delete Confirmation Modal */}
          <DeleteConfirmation
            visible={visible}
            hideModal={() => setVisible(false)}
            confirmDelete={confirmDelete}
            message="Do you want to delete this user?"
          />
          <ToastContainer />
        </div>
      </CCardBody>
    </CCard>
  )
}

export default UserListing
