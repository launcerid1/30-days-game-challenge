import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './Home.jsx'

const Day01Flappy = lazy(() => import('./games/day-01-flappy/index.jsx'))
const Day02Mario = lazy(() => import('./games/day-02-mario/index.jsx'))

function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="loading">Memuat game...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/day-01" element={<Day01Flappy />} />
          <Route path="/day-02" element={<Day02Mario />} />
          <Route path="*" element={<div className="not-found">404 - Game tidak ditemukan</div>} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
