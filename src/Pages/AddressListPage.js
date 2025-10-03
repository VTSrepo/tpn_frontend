import React from 'react';
import AddressList from '../Components/AddressList';

const AddressListPage = ({ addresses, onEdit, onDelete }) => (
  <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    
    <AddressList addresses={addresses} onEdit={onEdit}/>
  </div>
);


export default AddressListPage;