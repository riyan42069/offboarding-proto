import { Card, CardContent, Typography, Grid, LinearProgress, Box, Stack, Button, Avatar } from '@mui/material'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import PersonOutlineIcon from '@mui/icons-material/PersonOutlineOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'
import tltLogo from '../assets/TLT Logo (2).png'

function StatCard({ value, label, icon, color }) {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.dark`, width: 44, height: 44 }}>
          {icon}
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ lineHeight: 1.2 }}>{value}</Typography>
          <Typography variant="body2" color="text.secondary">{label}</Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

function Dashboard({ meetings, oneOnOnes, deliverables, requests, goTo }) {
  const meetingsDone = meetings.filter((m) => m.done).length
  const oneOnOnesDone = oneOnOnes.filter((o) => o.done).length
  const approvedDeliverables = deliverables.filter((d) => d.status === 'Approved').length

  const totalItems = meetings.length + oneOnOnes.length
  const doneItems = meetingsDone + oneOnOnesDone
  const percent = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100)

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Box component="img" src={tltLogo} alt="TLT Logo" sx={{ height: 72, objectFit: 'contain' }} />
      </Box>

      <Card variant="outlined" sx={{ mb: 3, p: 2.5 }}>
        <Typography variant="h5" gutterBottom>Progress Overview</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Offboarding Completed: {percent}%
        </Typography>
        <LinearProgress variant="determinate" value={percent} sx={{ height: 10, borderRadius: 5 }} />
      </Card>

      <Grid container spacing={2}>
        <Grid item xs={6} sm={4}>
          <StatCard
            value={`${meetingsDone} / ${meetings.length}`}
            label="Team Meetings"
            icon={<GroupsOutlinedIcon fontSize="small" />}
            color="primary"
          />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard
            value={`${oneOnOnesDone} / ${oneOnOnes.length}`}
            label="1:1 Sessions"
            icon={<PersonOutlineIcon fontSize="small" />}
            color="secondary"
          />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard
            value={`${approvedDeliverables} / ${deliverables.length}`}
            label="Approved Projects"
            icon={<CheckCircleOutlineIcon fontSize="small" />}
            color="success"
          />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard
            value={requests.length}
            label="Software Requests"
            icon={<AppsOutlinedIcon fontSize="small" />}
            color="info"
          />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard
            value={totalItems - doneItems}
            label="Remaining Sessions"
            icon={<HourglassEmptyIcon fontSize="small" />}
            color="warning"
          />
        </Grid>
      </Grid>

      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Quick Links</Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
        <Button variant="outlined" onClick={() => goTo('meetings')}>Meeting & 1:1 Attendance Hub</Button>
        <Button variant="outlined" onClick={() => goTo('deliverables')}>Code & Deliverable Submissions</Button>
        <Button variant="outlined" onClick={() => goTo('requests')}>Software & Plugin Request Form</Button>
      </Stack>
    </Box>
  )
}

export default Dashboard
