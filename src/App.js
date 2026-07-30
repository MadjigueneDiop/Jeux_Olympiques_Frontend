import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import Athletes from "./pages/athletes/Athletes";
import CreateAthlete from "./pages/athletes/CreateAthlete";
import EditAthlete from "./pages/athletes/EditAthlete";
import AthleteDetails from "./pages/athletes/AthleteDetails";
import Disciplines from "./pages/disciplines/Disciplines";
import Epreuves from "./pages/epreuves/Epreuves";
import Resultats from "./pages/resultats/Resultats";
import Medals from "./pages/medals/Medals";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/athletes"
          element={<Athletes />}
        />
<Route path="/athletes/create" element={<CreateAthlete />} />

<Route path="/athletes/edit/:id" element={<EditAthlete />} />

<Route path="/athletes/:id" element={<AthleteDetails />} />

<Route path="/disciplines" element={<Disciplines />} />

<Route path="/epreuves" element={<Epreuves />} />

<Route path="/resultats" element={<Resultats />} />
<Route path="/medals" element={<Medals />}/> 
     </Routes>

    </BrowserRouter>
  );
}

export default App;