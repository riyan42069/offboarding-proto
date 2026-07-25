import { useState } from 'react'
import { AppBar, Toolbar, Typography, Tabs, Tab, Container, Box } from '@mui/material'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import InventoryOutlinedIcon from '@mui/icons-material/InventoryOutlined'
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined'
import Dashboard from './pages/Dashboard.jsx'
import MeetingsPage from './pages/MeetingsPage.jsx'
import DeliverablesPage from './pages/DeliverablesPage.jsx'
import RequestsPage from './pages/RequestsPage.jsx'
import tltLogo from './assets/TLT Logo (2).png'

const NAV_ITEMS = [
  { value: 'dashboard', label: 'Dashboard', icon: <DashboardOutlinedIcon /> },
  { value: 'meetings', label: 'Meetings & 1:1s', icon: <GroupsOutlinedIcon /> },
  { value: 'deliverables', label: 'Deliverables', icon: <InventoryOutlinedIcon /> },
  { value: 'requests', label: 'Software Requests', icon: <AppsOutlinedIcon /> },
]

const initialMeetings = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  done: false,
  date: '',
  notes: '',
}))

const initialOneOnOnes = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  done: false,
  mentor: '',
  date: '',
  summary: '',
}))

function App() {
  const [page, setPage] = useState('dashboard')
  const [meetings, setMeetings] = useState(initialMeetings)
  const [oneOnOnes, setOneOnOnes] = useState(initialOneOnOnes)
  const [deliverables, setDeliverables] = useState([])
  const [requests, setRequests] = useState([])

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ flexWrap: 'wrap', py: 1, gap: 2 }}>
          <Box component="img" src={tltLogo} alt="TLT Logo" sx={{ height: 36, objectFit: 'contain' }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Offboarding & Cohort Tracking Portal
          </Typography>
        </Toolbar>
        <Tabs
          value={page}
          onChange={(_, value) => setPage(value)}
          textColor="inherit"
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            bgcolor: 'rgba(0, 0, 0, 0.12)',
            '& .MuiTabs-indicator': { bgcolor: '#fff', height: 3 },
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Tab
              key={item.value}
              value={item.value}
              label={item.label}
              icon={item.icon}
              iconPosition="start"
              sx={{ minHeight: 48, opacity: 0.85, '&.Mui-selected': { opacity: 1 } }}
            />
          ))}
        </Tabs>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        {page === 'dashboard' && (
          <Dashboard
            meetings={meetings}
            oneOnOnes={oneOnOnes}
            deliverables={deliverables}
            requests={requests}
            goTo={setPage}
          />
        )}
        {page === 'meetings' && (
          <MeetingsPage
            meetings={meetings}
            setMeetings={setMeetings}
            oneOnOnes={oneOnOnes}
            setOneOnOnes={setOneOnOnes}
          />
        )}
        {page === 'deliverables' && (
          <DeliverablesPage deliverables={deliverables} setDeliverables={setDeliverables} />
        )}
        {page === 'requests' && (
          <RequestsPage requests={requests} setRequests={setRequests} />
        )}
      </Container>
    </Box>
  )
}

export default App
