import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Counter from "./components/Counter";
import InputHandler from "./components/InputHandler";
import TodoApp from "./components/TodoApp";

import UserDashboard from "./pages/UserDashboard";
import ProductDashboard from "./pages/ProductDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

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

        <Route path="/UserDashboard" element={<UserDashboard />} />

        <Route path="/ProductDashboard" element={<ProductDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
