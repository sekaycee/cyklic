import { Route, Routes } from 'react-router'

import Layout from './pages/layout'
import Home from './pages/home'
import About from './pages/about'
import CyklicCare from './pages/care'
import Services from './pages/services'
import PrivacyPolicy from './pages/privacy'
import Models, { Bike } from './pages/bikes'
import Accessories from './pages/accessories'
import SavingsCalculator from './pages/savings'
import CookiesPolicy from './pages/cookie'
import TermsOfService from './pages/tos'
import Warranty from './pages/warranty'
import Careers from './pages/careers'
import Contact from './pages/contact'
import QuizPage from './pages/quiz'
import Press from './pages/press'
import FAQ from './pages/faqs'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="models" element={<Models />} />
        <Route path="contact" element={<Contact />} />
        <Route path="j-care" element={<CyklicCare />} />
        <Route path="cookie" element={<CookiesPolicy />} />
        <Route path="accessories" element={<Accessories />} />
        <Route path="savings" element={<SavingsCalculator />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<TermsOfService />} />
        <Route path="services" element={<Services />} />
        <Route path="warranty" element={<Warranty />} />
        <Route path="finder" element={<QuizPage />} />
        <Route path="jobs" element={<Careers />} />
        <Route path="press" element={<Press />} />
        <Route path="faqs" element={<FAQ />} />

        <Route path="bikes/:model" element={<Bike />} />
      </Route>
    </Routes>
  )
}

export default App
