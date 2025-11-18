
import CIcon from '@coreui/icons-react'

import {
  cilSpeedometer,
  cilPeople,
  cilHouse,
  cilChevronRight,
  cilMoney,
  cilStar,
  cilApplications,
  cilUser,
  cilList
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle} from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  
  {
    component: CNavItem,
    name: 'Users',
    to: '/user/listing',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
    // badge: {
    //   color: 'info',
    //   text: 'NEW',
    // },
  },



  // {
  //   component: CNavItem,
  //   name: 'PropertyListing',
  //   to: '/user/property/listing',
  //   icon: <CIcon icon={cilHouse} customClassName="nav-icon" />,
  // },

   {
    component: CNavGroup,
    name: 'Property Listing',
    icon: <CIcon icon={cilHouse} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
         name: 'Property Lists',
          to: '/user/property/listing',
      },
      
      {
        component: CNavItem,
        name: 'Bedrooms',
        to: '/user/property/bedrooms',
      },
      {
        component: CNavItem,
        name: 'Property Types',
        to: '/user/property/types',
      },

          {
        component: CNavItem,
        name: 'Furnishing Status',
        to: '/user/property/furnishing',
      },

         {
        component: CNavItem,
        name: 'Bathrooms',
        to: '/user/property/bathrooms',
      },
      {
        component: CNavItem,
        name: 'Balcony',
        to: '/user/property/balcony',
      },
      {
        component: CNavItem,
        name: 'Power Backup',
        to: '/user/property/powerbackup',
      },
      {
        component: CNavItem,
        name: 'Construction Status',
        to: '/user/property/constructionstatus',
      },
      {
        component: CNavItem,
        name: 'Purchase Type',
        to: '/user/property/purchasetype',
      },
      {
        component: CNavItem,
        name: 'Other Rooms',
        to: '/user/property/otherrooms',
      },
      {
        component: CNavItem,
        name: 'Ownership',
        to: '/user/property/ownership',
      },
      {
        component: CNavItem,
        name: 'Property Age',
        to: '/user/property/age',
      },

      // {
      //   component: CNavItem,
      //   name: 'Error 500',
      //   to: '/500',
      // },
    ],
  },

  {
    component: CNavItem,
    name: 'Payment History',
    to: '/user/payment/history',
    icon: <CIcon icon={cilMoney} customClassName="nav-icon" />,
  },


  {
    component: CNavItem,
    name: 'Reviews',
    to: '/user/reviews/listing',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Amenities',
    to: '/user/amenities',
    icon: <CIcon icon={cilApplications} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Applicants',
    to: '/user/view/applicants',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },



  {
    component: CNavItem,
    name: 'Roles',
    to: '/user/roles/list',
    icon: <CIcon icon={cilList} customClassName="nav-icon" />,
  },


  {
    component: CNavTitle,
    name: 'Extras',
  },
  {
    component: CNavGroup,
    name: 'Pages',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Login',
        to: '/',
      },
      {
        component: CNavItem,
        name: 'Register',
        to: '/register',
      },
      {
        component: CNavItem,
        name: 'Error 404',
        to: '/404',
      },
      {
        component: CNavItem,
        name: 'Error 500',
        to: '/500',
      },
    ],
  },

]

export default _nav
