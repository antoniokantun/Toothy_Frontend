import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import {AppLayout} from './layouts/AppLayout';
import { DashboardPage } from './features/dashboard/pages/DashboardPage';
import { CitasPage } from './features/citas/pages/CitasPage';
import { PacientesPage } from './features/pacientes/pages/PacientesPage';
import { OdontologosPage } from './features/odontologos/pages/OdontologosPage';
import { TratamientosPage } from './features/tratamientos/pages/TratamientosPage';
import { ConfiguracionPage } from './features/configuracion/pages/ConfiguracionPage';
import { LeadsPage } from './features/leads/pages/LeadsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="citas" element={<CitasPage />} />
          <Route path="pacientes" element={<PacientesPage />} />
          <Route path="odontologos" element={<OdontologosPage />} />
          <Route path="tratamientos" element={<TratamientosPage />} />
          <Route path="configuracion" element={<ConfiguracionPage />} />
          <Route path="leads" element={<LeadsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
