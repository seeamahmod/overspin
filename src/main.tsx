import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { SmoothScroll } from "./lib/motion";
import { ArticlePage, BookPage, CoachesPage, CourtsPage, Home, JournalPage, LegalPage, MembershipPage, NotFound, ProgramsPage } from "./pages";
import { CoachProfile } from "./pages/CoachProfile";
import "./styles.css";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/programs", element: <ProgramsPage /> },
      { path: "/coaches", element: <CoachesPage /> },
      { path: "/coaches/:slug", element: <CoachProfile /> },
      { path: "/courts", element: <CourtsPage /> },
      { path: "/membership", element: <MembershipPage /> },
      { path: "/journal", element: <JournalPage /> },
      { path: "/journal/:slug", element: <ArticlePage /> },
      { path: "/book", element: <BookPage /> },
      { path: "/privacy", element: <LegalPage page="privacy" /> },
      { path: "/cookies", element: <LegalPage page="cookies" /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScroll>
      <RouterProvider router={router} />
    </SmoothScroll>
  </StrictMode>,
);
