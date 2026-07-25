import { Card, CardContent, Typography, Checkbox, FormControlLabel, TextField, Box, Stack } from '@mui/material'

function MeetingsPage({ meetings, setMeetings, oneOnOnes, setOneOnOnes }) {
  function updateMeeting(id, patch) {
    setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))
  }

  function updateOneOnOne(id, patch) {
    setOneOnOnes((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)))
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Team Meetings (8 required)</Typography>
      <Stack spacing={1.5} sx={{ mb: 4 }}>
        {meetings.map((m) => (
          <Card key={m.id} variant="outlined">
            <CardContent>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={m.done}
                    onChange={(e) => updateMeeting(m.id, { done: e.target.checked })}
                  />
                }
                label={`Meeting ${m.id}`}
              />
              {m.done && (
                <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }} sx={{ mt: 1 }}>
                  <TextField
                    label="Date"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    value={m.date}
                    onChange={(e) => updateMeeting(m.id, { date: e.target.value })}
                  />
                  <TextField
                    label="Notes"
                    size="small"
                    fullWidth
                    placeholder="e.g. Attended make-up session"
                    value={m.notes}
                    onChange={(e) => updateMeeting(m.id, { notes: e.target.value })}
                  />
                </Stack>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Typography variant="h5" gutterBottom>Mentor 1:1 Sessions (5 required)</Typography>
      <Stack spacing={1.5}>
        {oneOnOnes.map((o) => (
          <Card key={o.id} variant="outlined">
            <CardContent>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={o.done}
                    onChange={(e) => updateOneOnOne(o.id, { done: e.target.checked })}
                  />
                }
                label={`1:1 Session ${o.id}`}
              />
              {o.done && (
                <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }} sx={{ mt: 1 }}>
                  <TextField
                    label="Mentor name"
                    size="small"
                    value={o.mentor}
                    onChange={(e) => updateOneOnOne(o.id, { mentor: e.target.value })}
                  />
                  <TextField
                    label="Date"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    value={o.date}
                    onChange={(e) => updateOneOnOne(o.id, { date: e.target.value })}
                  />
                  <TextField
                    label="Summary"
                    size="small"
                    fullWidth
                    placeholder="What was discussed?"
                    value={o.summary}
                    onChange={(e) => updateOneOnOne(o.id, { summary: e.target.value })}
                  />
                </Stack>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  )
}

export default MeetingsPage
