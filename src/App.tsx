import React from 'react'
import './App.scss'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainPage } from './pages/main-page'
import { Routes as AppRouts, SOLUTIONS_ROUTE } from './routes'
import { Footer } from './components/footer'
import { WorksPageSelector } from './pages/works-page-selector'
import { SolutionPage } from './pages/solution-page'
import { ScrollToTop } from './components/scroll-to-top'

function App() {
    return (
        <div className="app">
            <HashRouter>
                <ScrollToTop />
                <Routes>
                    <Route path={AppRouts.MAIN} element={<MainPage />} />
                    <Route
                        path={`/${SOLUTIONS_ROUTE}`}
                        element={
                            <Navigate
                                to={AppRouts.MAIN}
                                state={{ section: SOLUTIONS_ROUTE }}
                                replace
                            />
                        }
                    />
                    <Route
                        path={`/${SOLUTIONS_ROUTE}/:slug`}
                        element={<SolutionPage />}
                    />
                    <Route path={'/:id'} element={<WorksPageSelector />} />
                </Routes>
            </HashRouter>
            <Footer />
        </div>
    )
}

export default App
