import { BrowserRouter as Router, Routes, Route } from "react-router"

import Home from "./pages/Home"
import Nav from "./components/Nav"
import Dragonball from "./pages/DragonBall"
import RickAndMorty from "./pages/RickAndMorty"

function app() {
  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dragon" element={<Dragonball />} />
          <Route path="/rickandmorty" element={<RickAndMorty />} />

        </Routes>
      </Router>
    </>
  )
}

export default app; 
