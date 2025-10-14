import React from 'react';
import AddressList from '../Components/AddressList';
import {Button, Box} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AddressListPage = ({ addresses, onEdit, onDelete }) =>{
const navigate = useNavigate();
  const addNew = ()=>{
    navigate('/form');
  }

  const handleEdit = (index) => {
   // setEditingIndex(index);
    navigate('/form', { state: { editingAddress:addresses[index] } });
  };

   return (<div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
       <Button
                      variant="outlined"
                      size="small"
                      onClick={() => addNew()}
                      sx={{backgroundColor:'#7c2d12', color:'#fefcbf'}}
                    >
                      Add
                    </Button>
    </Box>
   
    <AddressList addresses={addresses} onEdit={handleEdit}/>
  </div>
);
} 
  


export default AddressListPage;