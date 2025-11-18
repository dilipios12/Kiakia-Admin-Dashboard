
import React, { useState } from "react";

import {
    CButton,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CCard,
    CForm,
    CFormInput
} from '@coreui/react';

function PaymentHistoryModal(){
    const[visible,setVisible]=useState(false)
    return(
         <CCard className="border-0 shadow-none bg-transparent">
                 <CButton size="sm" color="primary" onClick={() => setVisible(true)}>
                     Update
                 </CButton>
     
                 <CModal
                    visible={visible}
                    onClose={() => setVisible(false)}
                    aria-labelledby="updateUserModal"
                    size="lg"
                    alignment="center"
                    backdrop="static"
                    keyboard={false}
                 >
                     <CModalHeader
                         className="bg-primary text-white d-flex align-items-center justify-content-between"
                         style={{ borderRadius: "10px 10px 0 0", padding: "15px 20px" }}
                     >
                         <CModalTitle
                             id="updateUserModal"
                             className="fw-bold"
                             style={{ fontSize: "1.2rem", letterSpacing: "0.5px", textTransform: "uppercase" }}
                         >
                        Update Payment History
                         </CModalTitle>
                     </CModalHeader>
                     <CModalBody>
                         <CForm>
                             <CFormInput
                                 type="Date"
                                 id="exampleFormControlInput1"
                                 label="Data"
                                 placeholder="Date"
                                 aria-describedby="exampleFormControlInputHelpInline"
                             />
                             <CFormInput
                                 type="number"
                                 id="exampleFormControlInput1"
                                 label="Amount"
                                 placeholder="Amount"
                                 aria-describedby="exampleFormControlInputHelpInline"
                             />
                             <CFormInput
                                 type="status"
                                 id="exampleFormControlInput1"
                                 label="status"
                                 placeholder="status"
                                 aria-describedby="exampleFormControlInputHelpInline"
                             /> 

                               <CFormInput
                                 type="Method"
                                 id="exampleFormControlInput1"
                                 label="Method"
                                 placeholder="Method"
                                 aria-describedby="exampleFormControlInputHelpInline"
                             /> 

                             
                         </CForm>
                     </CModalBody>
                     <CModalFooter className="d-flex justify-content-between">
                         <CButton color="secondary" onClick={() => setVisible(false)}>
                             Close
                         </CButton>
                         <CButton color="primary">Save changes</CButton>
                     </CModalFooter>
                 </CModal>
             </CCard>
    )
}
export default PaymentHistoryModal;