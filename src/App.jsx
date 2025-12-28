import { RouterProvider } from "react-router-dom";
import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import { HeroUIProvider } from "@heroui/react";
import Home from "./Pages/Home/Home";
import MealDetails from "./Pages/MealDetails/MealDetails";
import Areas from "./Pages/Areas/Areas";
import AreaMeals from "./Pages/AreaMeals/AreaMeals";
import Ingredients from "./Pages/Ingredients/Ingredients";
import IngredientMeals from "./Pages/IngredientMeals/IngredientMeals";

let routers = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "mealdetails/:id", element: <MealDetails /> },
      { path: "areas", element: <Areas /> },
      { path: "ingredients", element: <Ingredients /> },
      { path: "ingredientmeals/:ingredient", element: <IngredientMeals /> },
      { path: "area/:area", element: <AreaMeals /> },
    ],
    errorElement: <div>404 Page Not Found</div>,
  },
]);

function App() {
  return (
    <>
      <HeroUIProvider>
        <RouterProvider router={routers} />
      </HeroUIProvider>
    </>
  );
}

export default App;
