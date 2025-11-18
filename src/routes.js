import { element } from 'prop-types'
import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Colors = React.lazy(() => import('./views/colors/Colors'))


// Pages
const Widgets = React.lazy(() => import('./views/widgets/Widgets'))
const UserListing = React.lazy(() => import('./views/pages/UserListing/UserListing'))
const PropertyListing = React.lazy(() => import('./views/pages/PropertyListing/PropertyListing'))
const UpdatePropertyListing = React.lazy(() => import('./views/pages/PropertyListing/UpdatePropertyListing/UpdatePropertyListing'))
const Paymenthistory = React.lazy(() => import('./views/pages/Paymenthistory/Paymenthistory'))
const ReviewsListing = React.lazy(() => import('./views/pages/ReviewsListing/ReviewsListing'))
const Amenities = React.lazy(() => import('./views/pages/Amenities/Amenities'))
const ViewApplicants = React.lazy(()=>import('./views/pages/ViewApplicants/ViewApplicants'))
const Roleslist = React.lazy(()=>import('./views/pages/ReviewsListing/ReviewsListing'))
const AddPropertyList = React.lazy(()=>import('./views/pages/PropertyListing/AddPropertyList/AddPropertyList'))
const AddAmenities = React.lazy(()=>import('./views/pages/Amenities/AddAmenities/AddAmenities'));
const PropertyBedRooms = React.lazy(()=>import('./views/pages/PropertyListing/PropertyBedRooms/PropertyBedRooms'));
const AddBedRooms = React.lazy(()=>import('./views/pages/PropertyListing/PropertyBedRooms/AddBedRooms/AddBedRooms'))

const Propertytypes = React.lazy(()=>import('./views/pages/PropertyListing/Propertytypes/Propertytypes'))
const CreatePropertyType = React.lazy(()=>import('./views/pages/PropertyListing/Propertytypes/CreatePropertyType/CreatePropertyType'));
const  PropertyBathrooms= React.lazy(()=>import("./views/pages/PropertyListing/PropertyBathrooms/PropertyBathrooms/"));
const AddBathRooms=React.lazy(()=>import("./views/pages/PropertyListing/PropertyBathrooms/AddBathRooms/AddBathRooms"))
const PropertyBalcony= React.lazy(()=>import("./views/pages/PropertyListing/PropertyBalcony/PropertyBalcony"));
const CreateBalcony = React.lazy(()=>import("./views/pages/PropertyListing/PropertyBalcony/CreateBalcony/CreateBalcony"))
const PropertyFurnishing = React.lazy(()=>import("./views/pages/PropertyListing/PropertyFurnishing/PropertyFurnishing"));
const AddFurnishing= React.lazy(()=>import("./views/pages/PropertyListing/PropertyFurnishing/AddFurnishing/AddFurnishing"));
const PropertyPowerBackup = React.lazy(()=>import("./views/pages/PropertyListing/PropertyPowerBackup/PropertyPowerBackup"));
const CreatePowerBackup= React.lazy(()=>import("./views/pages/PropertyListing/PropertyPowerBackup/CreatePowerBackup/CreatePowerBackup"));
const PropertyConstructionStatus = React.lazy(()=>import("./views/pages/PropertyListing/PropertyConstructionStatus/PropertyConstructionStatus"));
const CreateConstructionStatus= React.lazy(()=>import("./views/pages/PropertyListing/PropertyConstructionStatus/CreateConstructionStatus/CreateConstructionStatus"));
const PropertyPurchaseType = React.lazy(()=>import("./views/pages/PropertyListing/PropertyPurchaseType/PropertyPurchaseType"));
const CreatePurchaseType= React.lazy(()=>import("./views/pages/PropertyListing/PropertyPurchaseType/CreatePurchaseType/CreatePurchaseType"));
const PropertyOtherRooms = React.lazy(()=>import("./views/pages/PropertyListing/PropertyOtherRooms/PropertyOtherRooms"));
const CreateOtherRooms= React.lazy(()=>import("./views/pages/PropertyListing/PropertyOtherRooms/CreateOtherRooms/CreateOtherRooms"));
const PropertyOwnership = React.lazy(()=>import("./views/pages/PropertyListing/PropertyOwnership/PropertyOwnership"));
const CreateOwnership= React.lazy(()=>import("./views/pages/PropertyListing/PropertyOwnership/CreatePropertyOwnership/CreatePropertyOwnership"));
const PropertyAge = React.lazy(()=>import("./views/pages/PropertyListing/PropertyAge/PropertyAge"));
const CreatePropertyAge = React.lazy(()=>import("./views/pages/PropertyListing/PropertyAge/CreatePropertyAge/CreatePropertyAge"));

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/theme', name: 'Theme', element: Colors, exact: true },
  { path: '/theme/colors', name: 'Colors', element: Colors },
  { path: '/widgets', name: 'Widgets', element: Widgets },
  { path: '/user/listing', name: 'User Lists', element: UserListing },
  { path: '/user/property/listing', name: 'Property Listing', element: PropertyListing },
  { path: '/user/update/property/:id?', name: 'Update Property Listing', element: UpdatePropertyListing },
  { path: '/user/payment/history', name: 'Payment History', element: Paymenthistory },
  { path: '/user/reviews/listing', name: 'Reviews', element: ReviewsListing },
  { path: '/user/amenities', name: 'Amenities', element: Amenities },
  { path: '/user/view/applicants', name: 'Applicants', element: ViewApplicants },
  { path: '/user/roles/list', name: 'Roles', element: Roleslist },
  { path: '/user/addproperty/list', name:'Add Property', element: AddPropertyList },
  { path: '/user/add/amenities', name:'AddAmenities', element: AddAmenities },
  { path: '/user/property/bedrooms', name:'Bedrooms', element: PropertyBedRooms },
  { path: '/user/add/bedrooms', name:'Add Bedrooms', element: AddBedRooms },
  { path: '/user/property/types', name:'Property Types', element: Propertytypes },
  { path: '/user/create/propertytype', name:'Create Property Type', element: CreatePropertyType },
  { path: '/user/property/bathrooms', name:'Bathrooms', element: PropertyBathrooms },
  { path: '/user/addbathrooms', name:'Add Bathrooms', element: AddBathRooms },
  { path: '/user/property/balcony', name:'Balcony', element: PropertyBalcony },
  { path: '/user/create/balcony', name:'Create Balcony', element: CreateBalcony },
  { path: '/user/property/furnishing', name:'Furnishing Status', element: PropertyFurnishing },
  { path: '/user/create/furnishing', name:'Add Furnishing Status', element: AddFurnishing },
  { path: '/user/property/powerbackup', name:'Power Backup', element: PropertyPowerBackup },
  { path: '/user/create/powerbackup', name:'Create Power Backup', element: CreatePowerBackup },
  { path: '/user/property/constructionstatus', name:'Construction Status', element: PropertyConstructionStatus },
  { path: '/user/create/constructionstatus', name:'Create Construction Status', element: CreateConstructionStatus },
  { path: '/user/property/purchasetype', name:'Purchase Type', element: PropertyPurchaseType },
  { path: '/user/create/purchasetype', name:'Create Purchase Type', element: CreatePurchaseType },
  { path: '/user/property/otherrooms', name:'Property Other Rooms', element: PropertyOtherRooms },
  { path: '/user/create/otherrooms', name:'Create Other Rooms', element: CreateOtherRooms },
  { path: '/user/property/ownership', name:'Property Ownership', element: PropertyOwnership },
  { path: '/user/create/ownership', name:'Create Ownership', element: CreateOwnership },
  { path: '/user/property/age', name:'Property Age', element: PropertyAge },
  { path: '/user/create/propertyage', name:'Create Property Age', element: CreatePropertyAge },

// AddFurnishing
// PropertyFurnishing
]   


export default routes
