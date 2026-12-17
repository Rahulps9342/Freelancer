
import Home from "../pages/Home/Index";
import AllProjects from "../pages/Home/AllProjects";
import ProjectDetails from "../pages/Home/ProjectDetails";
import AllFreelancers from "../pages/Home/AllFreelancers";

const homeRoutes = [
  {
    index: true,
    element: <Home />,
  },
  {
    path: "projects",
    element: <AllProjects />,
  },
  {
    path: "projects/:id",
    element: <ProjectDetails />,
  },
  {
    path: "freelancers",
    element: <AllFreelancers />,
  },
];

export default homeRoutes;
