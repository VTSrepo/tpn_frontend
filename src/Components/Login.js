import React, { useState } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Container,
  Paper
} from '@mui/material';
import { useNavigate } from 'react-router-dom'; 

function LoginForm({ onLogin }) {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [pwd, setPwd] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://thepperumanallur.in/login', {user:{
        user_id: userId,
        pwd: pwd,
      }});

      setMessage(response.data.message || 'Login successful!');
      localStorage.setItem('user', JSON.stringify(response.data.user))
      setError(false);
       onLogin(true);

      // 🚀 Redirect after success
      setTimeout(() => {
        navigate('/list');
      }, 1000); // optional delay to show success message
    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed.');
      setError(true);
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Login
        </Typography>

        {message && (
          <Alert severity={error ? 'error' : 'success'} sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="User ID"
            variant="outlined"
            fullWidth
            margin="normal"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            required
          />

          <Box mt={2}>
            <Button type="submit" variant="contained" sx={{backgroundColor:'#7c2d12'}} fullWidth>
              Login
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default LoginForm;
