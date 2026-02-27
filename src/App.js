import React, { Suspense } from "react";

const Navbar = React.lazy(() => import("navbar/Navbar"));
const Products = React.lazy(() => import("products/Products"));

function App() {
  return (
    <div>
      <h1>🏠 Host App</h1>

      <Suspense fallback={<div>Loading Navbar...</div>}>
        <Navbar />
      </Suspense>

      <Suspense fallback={<div>Loading Products...</div>}>
        <Products />
      </Suspense>
    </div>
  );
}

export default App;