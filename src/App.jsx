import {lazy, Suspense} from 'react'
import {Routes, Route, Link, useLocation} from 'react-router-dom'
import Home from './Home.jsx'
import Notes from './Notes.jsx'
import { UserContext } from './UserContext.jsx'
import Nav from './Nav.jsx'
import StudyRoom from './StudyRoom.jsx'
import InfoPage from './InfoPage.jsx'
import Footer from './Footer.jsx'
import HubRedirect from './HubRedirect.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from './usePageTitle.js'

const TributeSection = lazy(() => import('./TributeSection.jsx'))
const TributePerson = lazy(() => import('./TributePerson.jsx'))
const Parents = lazy(() => import('./Parents.jsx'))
const RoomBoard = lazy(() => import('./RoomBoard.jsx'))
const AdminDashboard = lazy(() => import('./AdminDashboard.jsx'))
const AdminLogin = lazy(() => import('./AdminLogin.jsx'))
const StudyPartner = lazy(() => import('./StudyPartner'))
const CheckCode = lazy(() => import('./CheckCode.jsx'))
 
function App() {
  usePageTitle()
  const { pathname } = useLocation()

  return (
    <UserContext.Provider value = {{ nickname : "guest"}}> 
    <div>
      {/* Preview banner - remove at the soft launch */}
      <div className="pg-preview">
        Preview · opening soon
      </div>
      <Nav />

      {/* the key restarts the soft page-entry animation on every page change */}
      <div className="pg-page" key={pathname}>
      <Suspense fallback={<main className="pg-notes"><p>Loading…</p></main>}>
      <Routes>
        <Route path = "/" element = {<Home />} />
        <Route path = "/notes" element = {<Notes />} />
        <Route path = "/studyroom" element = {<StudyRoom />} />
        <Route path = "/tribute" element = {<TributeSection />} />
        <Route path = "/tribute/:id" element = {<TributePerson />} />
        <Route path = "/board" element = {<RoomBoard />} />
        <Route path = "/parents" element = {<Parents />} />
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
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      </div>
      <Footer />
    </div>
    </UserContext.Provider>
  )
}

export default App
