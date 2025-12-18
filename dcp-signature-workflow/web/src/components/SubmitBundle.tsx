
import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';

export default function SubmitBundle(){
  const [meta, setMeta] = useState({ vendor_name:'', invoice_number:'', amount:0, currency:'XOF', sap_po:'', sap_grn:'' });
  const [files, setFiles] = useState<FileList | null>(null);
  const [bundleId, setBundleId] = useState<string>('');

  const createBundle = async () => {
    const { data } = await axios.post('/bundles', meta, { baseURL: 'http://localhost:4000' });
    setBundleId(data.id);
  };

  const uploadFiles = async () => {
    if(!bundleId || !files) return;
    const form = new FormData();
    Array.from(files).forEach(f=>form.append('files', f));
    await axios.post(`/bundles/${bundleId}/files`, form, { baseURL: 'http://localhost:4000' });
  };

  const submit = async () => {
    if(!bundleId) return;
    await axios.post(`/bundles/${bundleId}/submit`, {}, { baseURL: 'http://localhost:4000' });
    alert('Flux démarré');
  };

  return (
    <Box sx={{ display:'grid', gap:2 }}>
      <Typography variant='h6'>Upload & métadonnées</Typography>
      <TextField label='Fournisseur' value={meta.vendor_name} onChange={e=>setMeta({ ...meta, vendor_name:e.target.value })}/>
      <TextField label='N° facture' value={meta.invoice_number} onChange={e=>setMeta({ ...meta, invoice_number:e.target.value })}/>
      <TextField label='Montant' type='number' value={meta.amount} onChange={e=>setMeta({ ...meta, amount:Number(e.target.value) })}/>
      <TextField label='Devise' value={meta.currency} onChange={e=>setMeta({ ...meta, currency:e.target.value })}/>
      <TextField label='SAP PO' value={meta.sap_po} onChange={e=>setMeta({ ...meta, sap_po:e.target.value })}/>
      <TextField label='SAP GRN' value={meta.sap_grn} onChange={e=>setMeta({ ...meta, sap_grn:e.target.value })}/>
      <Button onClick={createBundle} variant='outlined'>Créer la liasse</Button>

      <input type='file' multiple onChange={e=>setFiles(e.target.files)} />
      <Button onClick={uploadFiles} variant='outlined' disabled={!bundleId}>Uploader les fichiers</Button>

      <Button onClick={submit} variant='contained' disabled={!bundleId}>Démarrer le flow</Button>
    </Box>
  );
}
