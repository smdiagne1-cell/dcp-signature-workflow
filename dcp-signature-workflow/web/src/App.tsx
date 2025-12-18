
import React, { useEffect, useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import SubmitBundle from './components/SubmitBundle';
import ApprovalsList from './components/ApprovalsList';

export default function App() {
  const [view, setView] = useState<'submit'|'approve'>('submit');

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>DCP Signature Workflow</Typography>
      <Box sx={{ display:'flex', gap:2, mb:3 }}>
        <Button variant={view==='submit'?'contained':'outlined'} onClick={()=>setView('submit')}>Démarrer un flux</Button>
        <Button variant={view==='approve'?'contained':'outlined'} onClick={()=>setView('approve')}>Mes approbations</Button>
      </Box>
      {view==='submit' ? <SubmitBundle/> : <ApprovalsList/>}
    </Container>
  );
}
