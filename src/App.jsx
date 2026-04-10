import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from "framer-motion"

import Reniec from './pages/Reniec'
import Monitor from './routes/Monitor'
import Carterizacion from './routes/Carterizacion'

import Loader from './pages/Loader'

const pageVariants = {
  initial: {
    opacity: 0,
    y: 10,
    filter: "blur(6px)"
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(6px)",
    transition: {
      duration: 0.25,
      ease: "easeIn"
    }
  }
}

function AppRoutes() {

  const location = useLocation()
  const [loadingRoute, setLoadingRoute] = useState(false)

  useEffect(() => {

    setLoadingRoute(true)

    const timer = setTimeout(() => {
      setLoadingRoute(false)
    }, 650)

    return () => clearTimeout(timer)

  }, [location.pathname])

  return (
    <>
      {/* LOADER GLOBAL */}
      <Loader show={loadingRoute} />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ height: "100%" }}
        >

          <Routes location={location}>

            {/* BUSQUEDA */}
            <Route
              path="/reniec"
              element={<Reniec />}
            />

            {/* MONITOR */}
            <Route
              path="/monitor"
              element={<Monitor />}
            />

            {/* CARTERIZACION */}
            <Route
              path="/cartera"
              element={<Carterizacion />}
            />

          </Routes>

        </motion.div>
      </AnimatePresence>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App