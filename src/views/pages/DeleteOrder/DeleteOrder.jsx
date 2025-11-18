import React from "react";
import {
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CButton,
  CCard
} from "@coreui/react";
import { ImCross } from "react-icons/im";
import "./DeleteModal.css";

const DeleteConfirmation = ({ visible, hideModal, confirmDelete, message }) => {
  return (
    <CCard className="border-0 shadow-none bg-transparent">
      <CModal
        size="sm"
        visible={visible}
        onClose={hideModal}
        aria-labelledby="deleteConfirmModal"
        alignment="center"
        className="delete-modal"
        backdrop="static"
        keyboard={false}
      >
        <CModalHeader className="border-0 pb-0">
          <CModalTitle className="w-100 text-center fw-bold">
            Confirm Delete
          </CModalTitle>
        </CModalHeader>

        <CModalBody className="text-center">
          <div className="icon-box">
            <ImCross className="delete-icon" />
          </div>
          <h5 className="fw-bold mt-3">Are you sure?</h5>
          <p className="text-muted">{message}</p>
        </CModalBody>

        <CModalFooter className="d-flex flex-column gap-2 border-0">
          <CButton
            color="danger"
            className="w-100 fw-semibold"
            onClick={confirmDelete}
          >
            Yes, Delete
          </CButton>
          <CButton
            color="secondary"
            className="w-100 fw-semibold"
            onClick={hideModal}
          >
            Cancel
          </CButton>
        </CModalFooter>
      </CModal>
    </CCard>
  );
};

export default DeleteConfirmation;
