import { BrowserRouter, Route, Routes } from 'react-router-dom';
import DefaultLayout from './layouts/DefaultLayout';
import HomePage from './pages/HomePage';
import SingleMovie from './pages/SingleMovie';
import Loader from './components/Loader';

import { AuthProvider } from './contexts/AuthContext';
import { LoaderProvider } from './contexts/LoaderContext';
// import { useLoader } from './contexts/LoaderContext';

import './index.css'

// function TestButton() {
//   const { showLoader, hideLoader } = useLoader();
//   const handleClick = () => {
//     showLoader();
//     setTimeout(() => {
//       hideLoader();
//     }, 2000);
//   };
//   return (
//     <div style={{ textAlign: "center", marginTop: "20px" }}>
//       <button onClick={handleClick}>Test Loader</button>
//     </div>
//   );
// }

export default function App() {
  return (
    <>
      <LoaderProvider>
        <AuthProvider>
          <BrowserRouter>
            <Loader />
            {/* <TestButton /> */}
            <Routes>
              <Route element={<DefaultLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/movies/:id" element={<SingleMovie />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LoaderProvider>
    </>
  );
}