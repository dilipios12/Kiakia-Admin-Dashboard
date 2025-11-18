import React from "react";
import { 
  CCard, 
  CCardHeader, 
  CCardBody, 
  CButton 
} from "@coreui/react";
function ReviewsListing() {
  return (
    <CCard>
      <CCardHeader className="text-uppercase font-weight-bold">
        Reviews Listing
      </CCardHeader>
      <CCardBody>
             <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light ">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Reviewer</th>
              <th scope="col">Property</th>
              <th scope="col">Rating</th>
              <th scope="col">Review</th>
              <th scope="col">Date</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>1</th>
              <td>Rahul Sharma</td>
              <td>Sunset Villa</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td>Excellent property and service!</td>
              <td>01-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>2</th>
              <td>Priya Mehta</td>
              <td>Greenwood Apartments</td>
              <td>⭐⭐⭐⭐</td>
              <td>Very good location and facilities.</td>
              <td>02-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>3</th>
              <td>Arjun Patel</td>
              <td>Lakeview Residency</td>
              <td>⭐⭐⭐</td>
              <td>Decent, but needs maintenance.</td>
              <td>03-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>4</th>
              <td>Sneha Rao</td>
              <td>Hilltop Mansion</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td>Amazing view and comfortable stay.</td>
              <td>04-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>5</th>
              <td>Kunal Verma</td>
              <td>Royal Enclave</td>
              <td>⭐⭐⭐⭐</td>
              <td>Spacious rooms, good value.</td>
              <td>05-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>6</th>
              <td>Aditi Singh</td>
              <td>Silver Heights</td>
              <td>⭐⭐⭐</td>
              <td>Average, but location is great.</td>
              <td>06-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>7</th>
              <td>Rohit Gupta</td>
              <td>City Center Plaza</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td>Perfect place for families.</td>
              <td>07-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>8</th>
              <td>Anjali Nair</td>
              <td>Blue Ocean Flats</td>
              <td>⭐⭐⭐⭐</td>
              <td>Good amenities, near the beach.</td>
              <td>08-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>9</th>
              <td>Suresh Kumar</td>
              <td>Garden Estate</td>
              <td>⭐⭐⭐</td>
              <td>Not bad, but could improve.</td>
              <td>09-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
            <tr>
              <th>10</th>
              <td>Pooja Desai</td>
              <td>Elite Residency</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td>Excellent luxury property!</td>
              <td>10-08-2025</td>
              <td><CButton color="danger" size="sm">Delete</CButton></td>
            </tr>
          </tbody>
        </table>
        </div>
      </CCardBody>
    </CCard>
  );
}

export default ReviewsListing;
