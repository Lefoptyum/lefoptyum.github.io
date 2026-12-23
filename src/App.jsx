import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "./components/content/Loader";
const Page = lazy(() => import("./components/Page"));

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {/* <Loader /> */}
              <Suspense fallback={null}>
                <Page />
              </Suspense>
            </>
          }
        ></Route>
      </Routes>
    </Router>
  );
}
