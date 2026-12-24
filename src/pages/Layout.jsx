import { Outlet } from 'react-router'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import { Suspense } from 'react'
import { Loading } from '../components/Status.jsx'
import ReloadPrompt from '../components/ReloadPrompt.jsx'
import OfflineBanner from '../components/OfflineBanner.jsx'

function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}> {/* shown while a lazy page downloads */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  )
}

export default Layout