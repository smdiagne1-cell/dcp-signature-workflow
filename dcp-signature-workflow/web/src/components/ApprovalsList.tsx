
import React, { useEffect, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';

export default function ApprovalsList(){
  const [bundleId, setBundleId] = useState('');
  const [step, setStep] = useState<'CHEF_COMPTABLE'|'CFO'|'CEO'|'CONTROLE_INTERNE'>('CHEF_COMPTABLE');
  const [comment, setComment] = useState('');

  const approve = async () => {
    await axios.post(`/approvals/${bundleId}/decide`, { step, decision:'APPROVE', comment }, { baseURL: 'http://localhost:4000' });
    alert('Approuvé');
  };

  const reject = async () => {
    await axios.post(`/approvals/${bundleId}/decide`, { step, decision:'REJECT', comment }, { baseURL: 'http://localhost:4000' });
    alert('Rejeté');
  };

  return (
    <Box sx={{ display:'grid', gap:2 }}>
      <Typography variant='h6'>Mes approbations</Typography>
      <TextField label='Bundle ID' value={bundleId} onChange={e=>setBundleId(e.target.value)} />
      <TextField label='Étape' value={step} onChange={e=>setStep(e.target.value as any)} />
      <TextField label='Commentaire' value={comment} onChange={e=>setComment(e.target.value)} />
      <Box sx={{ display:'flex', gap:2 }}>
        <Button variant='contained' onClick={approve}>Approuver</Button>
        <Button variant='outlined' color='error' onClick={reject}>Rejeter</Button>
      </Box>
    </Box>
  );
}
