import { useState } from 'react'
import {
  Card, CardContent, Typography, TextField, Button, Box, Stack, Alert,
  Table, TableHead, TableBody, TableRow, TableCell, Chip, Link,
} from '@mui/material'

const emptyForm = {
  title: '',
  repo: '',
  staging: '',
  drive: '',
  notes: '',
}

function isValidUrl(value) {
  if (!value) return true
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}

const statusColor = {
  'Pending Review': 'warning',
  'Approved': 'success',
  'Folder Archived': 'default',
}

function DeliverablesPage({ deliverables, setDeliverables }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Project title is required.')
      return
    }
    if (!isValidUrl(form.repo) || !isValidUrl(form.staging) || !isValidUrl(form.drive)) {
      setError('One or more links are not valid URLs.')
      return
    }
    setError('')
    setDeliverables((prev) => [
      ...prev,
      { ...form, id: Date.now(), status: 'Pending Review' },
    ])
    setForm(emptyForm)
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Submit a Deliverable</Typography>
      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Project Title"
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
              />
              <TextField
                label="GitHub / Repository Link"
                type="url"
                placeholder="https://github.com/..."
                value={form.repo}
                onChange={(e) => handleChange('repo', e.target.value)}
              />
              <TextField
                label="Live Staging / Demo Link"
                type="url"
                placeholder="https://..."
                value={form.staging}
                onChange={(e) => handleChange('staging', e.target.value)}
              />
              <TextField
                label="Asset Drive Folder"
                type="url"
                placeholder="https://drive.google.com/..."
                value={form.drive}
                onChange={(e) => handleChange('drive', e.target.value)}
              />
              <TextField
                label="Setup Notes / Readme Summary"
                multiline
                minRows={2}
                value={form.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
              />
              {error && <Alert severity="error">{error}</Alert>}
              <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
                Submit
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>Past Submissions</Typography>
      {deliverables.length === 0 ? (
        <Typography color="text.secondary">No submissions yet.</Typography>
      ) : (
        <Card variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Repo</TableCell>
                <TableCell>Staging</TableCell>
                <TableCell>Drive</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deliverables.map((d) => (
                <TableRow key={d.id}>
                  <TableCell>{d.title}</TableCell>
                  <TableCell>{d.repo ? <Link href={d.repo} target="_blank" rel="noreferrer">Link</Link> : '-'}</TableCell>
                  <TableCell>{d.staging ? <Link href={d.staging} target="_blank" rel="noreferrer">Link</Link> : '-'}</TableCell>
                  <TableCell>{d.drive ? <Link href={d.drive} target="_blank" rel="noreferrer">Link</Link> : '-'}</TableCell>
                  <TableCell><Chip label={d.status} color={statusColor[d.status] || 'default'} size="small" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </Box>
  )
}

export default DeliverablesPage
