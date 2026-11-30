import {Routes, Route, Link} from 'react-router-dom'
import Home from './Home.jsx'
import Notes from './Notes.jsx'
import { UserContext } from './UserContext.jsx'
import Nav from './Nav.jsx'
import StudyRoom from './StudyRoom.jsx'
import TributeSection from './TributeSection.jsx'
import CheckCode from './CheckCode.jsx'
import AdminLogin from './AdminLogin.jsx'
import AdminDashboard from './AdminDashboard.jsx'
import InfoPage from './InfoPage.jsx'
import Footer from './Footer.jsx'
import StudyPartner from './StudyPartner'
import HubRedirect from './HubRedirect.jsx'

 
function App() {

  return (
    <UserContext.Provider value = {{ nickname : "guest"}}> 
    <div>
      {/* Preview banner - remove at the soft launch */}
      <div style={{ background: "#8900ff", color: "#fff", textAlign: "center",
                    padding: "6px 12px", fontSize: "14px" }}>
        Preview · launching December 2026
      </div>
      <Nav />

      <Routes>
        <Route path = "/" element = {<Home />} />
        <Route path = "/notes" element = {<Notes />} />
        <Route path = "/studyroom" element = {<StudyRoom />} />
        <Route path = "/tribute" element = {<TributeSection />} />
        <Route path = "/check" element = {<CheckCode />} />
        <Route path="/study-partner" element={<StudyPartner />} />
        <Route path = "/admin/login" element = {<AdminLogin />} />
        <Route path = "/admin" element = {<AdminDashboard />} />
        <Route path="/terms" element={<InfoPage pageKey="terms" />} />
        <Route path="/privacy" element={<InfoPage pageKey="privacy" />} />
        <Route path="/grievance" element={<InfoPage pageKey="grievance" />} />
        <Route path="/faq" element={<InfoPage pageKey="faq" />} />
        <Route path="/about" element={<InfoPage pageKey="about" />} />
        <Route path="/panelists" element={<HubRedirect query="?p=samarth&officer=1" />} />
        <Route path="/mock" element={<HubRedirect query="?p=samarth" />} />
        <Route path="/ask" element={<HubRedirect query="?p=samarth&tab=ask" />} />
      </Routes>
      <Footer />
    </div>
    </UserContext.Provider>
  )
}

export default App
