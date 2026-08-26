import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Counter from "./components/Counter";
import InputHandler from "./components/InputHandler";
import TodoApp from "./components/TodoApp";
import AllProduct from "./pages/AllProduct";
import UserDashboard from "./pages/UserDashboard";
import ProductDashboard from "./pages/ProductDashboard";

function App() {
  return (
    <BrowserRouter>
      <nav className="p-5 border-b flex gap-5">
        <Link to="/">Home</Link>
        <Link to="/UserDashboard">Users</Link>
        <Link to="/ProductDashboard">Products</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="max-w-4xl mx-auto p-8">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-4">
                React Interview Tasks
              </h1>
              <div className="space-y-6">
                <Counter />
                <InputHandler />
                <TodoApp />
              </div>
            </div>
          }
        />
<Route path="/AllProduct" element={<AllProduct />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />

        <Route path="/ProductDashboard" element={<ProductDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
