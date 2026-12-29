import {useEffect} from "react";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
useEffect(()=>{const handler=(e:MessageEvent)=>{if(e.source!==parent||!['http://localhost:3000','http://127.0.0.1:3000',import.meta.env.VITE_FF_STUDIO_ORIGIN||''].filter(Boolean).includes(e.origin))return;const k=e.data?.ffSection;if(typeof k!=='string')return;const id=({identity:'landingDiv',projects:'work',additional:'additional'} as Record<string,string>)[k]||k;document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};window.addEventListener('message',handler);return()=>window.removeEventListener('message',handler)},[]);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    <CharacterModel />
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      
      
    </BrowserRouter>
  );
};

export default App;
