import React, { useState } from "react";
import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CForm,
  CFormInput,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilCreditCard } from "@coreui/icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { changePassword } from "../../../api/auth";

function ChangePasswordModal() {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    const { currentPassword, newPassword, confirmPassword } = formData;

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required", { autoClose: 3000 });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match", { autoClose: 3000 });
      return;
    }

    try {
      await changePassword(currentPassword, newPassword);
      toast.success("✅ Password changed successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });

      // Clear form after successful change
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setVisible(false); // optionally close modal
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Failed to change password", {
        autoClose: 4000,
      });
    }
  };

  return (
    <div>
      <CButton onClick={() => setVisible(true)} style={{whiteSpace:"nowrap"}}>
        <CIcon icon={cilCreditCard} className="me-2"  /> Change Password
      </CButton>

      <CModal alignment="center" visible={visible} onClose={() => setVisible(false)} backdrop="static" keyboard={false}>
        <CModalHeader closeButton>
          <CModalTitle className="fw-bold text-primary">🔒 Change Password</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormInput
              type="password"
              name="currentPassword"
              placeholder="Enter Current Password"
              value={formData.currentPassword}
              onChange={handleChange}
              className="mb-3 p-2"
            />
            <CFormInput
              type="password"
              name="newPassword"
              placeholder="Enter New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="mb-3 p-2"
            />
            <CFormInput
              type="password"
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="mb-3 p-2"
            />
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" variant="ghost" onClick={() => setVisible(false)}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleSubmit}>
            Save Changes
          </CButton>
        </CModalFooter>
      </CModal>

      <ToastContainer position="top-right" newestOnTop />
    </div>
  );
}

export default ChangePasswordModal;

