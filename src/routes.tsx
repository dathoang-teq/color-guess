import { createBrowserRouter } from "react-router";

import MainLayout from "./layouts/MainLayout";
import GuessBackColor from "./pages/GuessBackColor";
import Home from "./pages/Home";
import PllRecognition from "./pages/PllRecognition";
import Quizz from "./pages/Quizz";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "quizz", Component: Quizz },
      { path: "guess-back-color", Component: GuessBackColor },
      { path: "pll-regconization", Component: PllRecognition },
    ],
  },
]);

export default router;
