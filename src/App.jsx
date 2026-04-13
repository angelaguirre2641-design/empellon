import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Cartas from './pages/Cartas.jsx';
import Reservas from './pages/Reservas.jsx';
import Confirmacion from './pages/Confirmacion.jsx';
import ReservasList from './pages/ReservasList.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cartas" element={<Cartas />} />
        <Route path="reservas" element={<Reservas />} />
        <Route path="confirmacion" element={<Confirmacion />} />
        <Route path="reservas-list" element={<ReservasList />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
