import { useState } from 'react'
import {
  Card, CardContent, Typography, TextField, Button, Box, Stack, Alert,
  Table, TableHead, TableBody, TableRow, TableCell, Chip,
  MenuItem,
} from '@mui/material'

const emptyForm = {
  tool: '',
  category: 'IDE',
  justification: '',
  cost: '',
}

const categories = ['IDE', 'CMS Plugin', 'API key', 'Other']

const statusColor = {
  'Approved': 'success',
  'Under Review': 'warning',
  'Alternative Suggested': 'info',
}

function RequestsPage({ requests, setRequests }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.tool.trim() || !form.justification.trim()) {
      setError('Tool name and justification are required.')
      return
    }
    setError('')
    setRequests((prev) => [
      ...prev,
      { ...form, id: Date.now(), status: 'Under Review' },
    ])
    setForm(emptyForm)
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Request Software / Plugin</Typography>
      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Tool / Plugin Name"
                value={form.tool}
                onChange={(e) => handleChange('tool', e.target.value)}
              />
              <TextField
                select
                label="Category"
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
              >
                {categories.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>
              <TextField
                label="Justification"
                multiline
                minRows={2}
                value={form.justification}
                onChange={(e) => handleChange('justification', e.target.value)}
              />
              <TextField
                label="Cost / Tier"
                placeholder="e.g. Free, $10/mo"
                value={form.cost}
                onChange={(e) => handleChange('cost', e.target.value)}
              />
              {error && <Alert severity="error">{error}</Alert>}
              <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
                Submit Request
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>Request Status Queue</Typography>
      {requests.length === 0 ? (
        <Typography color="text.secondary">No requests yet.</Typography>
      ) : (
        <Card variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Tool</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Cost/Tier</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.tool}</TableCell>
                  <TableCell>{r.category}</TableCell>
                  <TableCell>{r.cost || '-'}</TableCell>
                  <TableCell><Chip label={r.status} color={statusColor[r.status] || 'default'} size="small" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </Box>
  )
}

export default RequestsPage
