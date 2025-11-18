import React from "react";
import {
    CCard,
    CCardHeader,
    CCardBody,
    CButton
} from "@coreui/react";
import PaymentHistoryModal from "./PaymentHistoryModal/PaymentHistoryModal";
import { ToastContainer, toast } from "react-toastify";
function PaymentHistory() {

    const paymenthistory = [
        { id: "1", Date: "01-08-2025", Amount: "34", Status: "✅ Paid", Method: "UPI" },
        { id: "2", Date: "13-12-2024", Amount: "34", Status: "❌ Failed", Method: "Debit Card" },

        { id: "3", Date: "22-8-2014", Amount: "334", Status: "✅ Paid", Method: "UPI" },
        { id: "4", Date: "01-08-2005", Amount: "204", Status: "✅ Paid", Method: "Net Banking" },
        { id: "5", Date: "01-08-2025", Amount: "34", Status: "✅ Paid", Method: "UPI" },
        { id: "6", Date: "15-11-2023", Amount: "2234", Status: "❌ Failed", Method: "UPI" },


    ]

    const HandeleteDelete = () => {
        toast.error("server error")
    }
    return (
        <CCard>
            <CCardHeader className="text-uppercase font-weight-bold">
                Payment / History
            </CCardHeader>
            <CCardBody>
                <div className="table-responsive">
                    <table className="table table-striped table-hover align-middle">
                        <thead className="table-light text-uppercase">
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Date</th>
                                <th scope="col">Amount</th>
                                <th scope="col">Status</th>
                                <th scope="col">Method</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                paymenthistory.map((item,id) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.Date}</td>
                                        <td>{item.Amount}</td>
                                        <td>{item.Status}</td>
                                        <td>{item.Method}</td>
                                        <td className="text-center">
                                            <div className="d-flex flex-column flex-md-row gap-2">
                                                <CButton size="sm" color="danger" onClick={HandeleteDelete}>Delete</CButton>
                                                <PaymentHistoryModal />
                                            </div>
                                        </td>

                                    </tr>
                                ))
                            }

                        </tbody>
                    </table>
                </div>
            </CCardBody>
        </CCard>
    );
}

export default PaymentHistory;
