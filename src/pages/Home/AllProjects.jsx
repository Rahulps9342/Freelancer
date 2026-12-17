
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// PROJECT DATA
export const mockProjects = [
  {
    id: 1,
    companyName: "Skyraan Technologies",
    companyLogo: "https://picsum.photos/seed/skyraan/80/80",
    postedBy: "Jhone Mehathy",
    title: 'Simple logo for "VIP Creator" (Content creator website)',
    postedTime: "1 hour",
    location: "Saravanambatti-Coimbatore",
    description:
      'Project: Simple logo for "VIP Creator". Minimalistic, clean, modern. Requirements: Text logo "LorranaVIP". Simple icon or monogram optional.',
    skills: ["Figma", "Illustrator", "Photoshop", "Canva", "XD"],
    category: "UI/UX Designer",
    duration: "1 Year",
    freelancers: "0/3 Freelancers",
    budgetType: "Fixed Price",
  },
  {
    id: 2,
    companyName: "Skyraan Technologies",
    companyLogo: "https://picsum.photos/seed/skyraan/80/80",
    postedBy: "Jhone Mehathy",
    title: 'Simple logo for "VIP Creator" (Content creator website)',
    postedTime: "1 hour",
    location: "Saravanambatti-Coimbatore",
    description:
      "Looking for a creative designer to create a simple, clean and modern logo for a content creator website.",
    skills: ["Figma", "Illustrator", "Photoshop", "Canva", "XD"],
    category: "UI/UX Designer",
    duration: "1 Year",
    freelancers: "0/3 Freelancers",
    budgetType: "Fixed Price",
  },
  {
    id: 3,
    companyName: "Skyraan Technologies",
    companyLogo: "https://picsum.photos/seed/digital/80/80",
    postedBy: "Jhone Mehathy",
    title: "Landing page design for a SaaS product",
    postedTime: "3 hours",
    location: "Peelamedu-Coimbatore",
    description:
      "Need a modern landing page design with hero, pricing and testimonial sections. Should be clean, responsive and professional.",
    skills: ["Figma", "Webflow"],
    category: "Designer",
    duration: "2 Months",
    freelancers: "1/3 Freelancers",
    budgetType: "Fixed Price",
  },
  {
    id: 4,
    companyName: "Skyraan Technologies",
    companyLogo: "https://picsum.photos/seed/digital/80/80",
    postedBy: "Jhone Mehathy",
    title: "Mobile app UI kit for a fitness startup",
    postedTime: "5 hours",
    location: "Gandhipuram-Coimbatore",
    description:
      "Looking for a designer to create a complete mobile UI kit with onboarding, dashboard, workout and profile screens.",
    skills: ["Figma", "Photoshop", "XD", "Sketch"],
    category: "Designer",
    duration: "3 Months",
    freelancers: "2/3 Freelancers",
    budgetType: "Fixed Price",
  },
];

// SAFE LOCAL STORAGE FUNCTIONS
const getSavedJobs = () => {
  try {
    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    return Array.isArray(savedJobs)
      ? savedJobs.map(Number)
      : [];
  } catch {
    return [];
  }
};

const updateSavedJobs = (updatedJobs) => {
  try {
    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );
    return true;
  } catch {
    alert("Unable to save project. Please try again.");
    return false;
  }
};

// BOOKMARK ICON
const BookmarkIcon = ({ filled = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
  </svg>
);

// THREE DOTS ICON
const MoreIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <circle cx="12" cy="5" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="12" cy="19" r="1.7" />
  </svg>
);

// SHARE ICON
const ShareIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 16V3" />
    <path d="m7 8 5-5 5 5" />
    <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
  </svg>
);

// REPORT ICON
const FlagIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 22V4" />
    <path d="M4 4c5-4 11 4 16 0v11c-5 4-11-4-16 0" />
  </svg>
);

// INDIVIDUAL PROJECT CARD
const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const projectId = Number(project.id);

  // SAVE STATE
  const [isSaved, setIsSaved] = useState(() =>
    getSavedJobs().includes(projectId)
  );

  // DROPDOWN STATE
  const [showMenu, setShowMenu] = useState(false);

  // SAVE / UNSAVE PROJECT
  const handleSave = () => {
    const savedJobs = getSavedJobs();

    let updatedJobs;

    if (savedJobs.includes(projectId)) {
      updatedJobs = savedJobs.filter(
        (id) => id !== projectId
      );
    } else {
      updatedJobs = [...new Set([...savedJobs, projectId])];
    }

    if (updateSavedJobs(updatedJobs)) {
      setIsSaved(updatedJobs.includes(projectId));
    }
  };

  // SHARE PROJECT
  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/projects/${project.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: "Check out this project!",
          url: shareUrl,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        alert("Project link copied successfully!");
      } else {
        window.prompt("Copy this project link:", shareUrl);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share project.");
      }
    } finally {
      setShowMenu(false);
    }
  };

  // REPORT PROJECT
  const handleReport = () => {
    setShowMenu(false);
    alert("Report Project feature coming soon!");
  };

  return (
    <div className="border-b border-gray-200 py-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">

        {/* COMPANY LOGO */}
        <img
          src={project.companyLogo}
          alt={project.companyName || "Company"}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">

          {/* COMPANY DETAILS AND ACTION BUTTONS */}
          <div className="flex items-start justify-between gap-3">

            {/* COMPANY INFORMATION */}
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-800">
                {project.companyName}
              </h3>

              <p className="mt-1 text-gray-500">
                Posted by {project.postedBy}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

              {/* SEND INTEREST */}
              <button
                type="button"
                onClick={() =>
                  navigate(`/projects/${project.id}`)
                }
                className="whitespace-nowrap rounded-md bg-blue-500 px-4 py-2.5 font-medium text-white transition hover:bg-blue-600"
              >
                Send Interest
              </button>

              {/* SAVE PROJECT */}
              <button
                type="button"
                onClick={handleSave}
                title={isSaved ? "Unsave Job" : "Save Job"}
                aria-label={isSaved ? "Unsave Job" : "Save Job"}
                aria-pressed={isSaved}
                className={`flex h-9 w-8 items-center justify-center rounded-md transition ${
                  isSaved
                    ? "text-blue-600"
                    : "text-gray-800 hover:bg-gray-100"
                }`}
              >
                <BookmarkIcon filled={isSaved} />
              </button>

              {/* THREE DOTS MENU */}
              <div className="relative">

                <button
                  type="button"
                  onClick={() => setShowMenu((prev) => !prev)}
                  aria-label="More options"
                  aria-expanded={showMenu}
                  className="flex h-9 w-7 items-center justify-center rounded-md text-gray-800 transition hover:bg-gray-100"
                >
                  <MoreIcon />
                </button>

                {/* DROPDOWN MENU */}
                {showMenu && (
                  <>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="fixed inset-0 z-40 cursor-default"
                      onClick={() => setShowMenu(false)}
                    />

                    <div className="absolute right-0 top-10 z-50 w-44 rounded-lg border border-gray-200 bg-white py-2 shadow-lg">

                      {/* SHARE PROJECT */}
                      <button
                        type="button"
                        onClick={handleShare}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-gray-700 hover:bg-gray-100"
                      >
                        <ShareIcon />
                        Share Project
                      </button>

                      {/* REPORT PROJECT */}
                      <button
                        type="button"
                        onClick={handleReport}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-gray-700 hover:bg-gray-100"
                      >
                        <FlagIcon />
                        Report Project
                      </button>

                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* PROJECT TITLE */}
          <h2 className="mt-3 font-semibold text-gray-900">
            {project.title}
          </h2>

          {/* LOCATION AND POSTED TIME */}
          <div className="mt-2 flex flex-wrap gap-3 text-gray-600">
            <span>◉ {project.location}</span>
            <span>◷ {project.postedTime} ago</span>
          </div>

          {/* PROJECT DESCRIPTION */}
          <p className="mt-3 leading-6 text-gray-600">
            {project.description}
          </p>

          {/* SKILLS */}
          <div className="mt-3 flex flex-wrap gap-2">
            {(Array.isArray(project.skills) ? project.skills : []).map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-600"
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* PROJECT INFORMATION */}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-green-700">
            <span>● {project.category}</span>
            <span>◷ {project.duration}</span>
            <span>♙ {project.freelancers}</span>
            <span>◆ {project.budgetType}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

// ALL PROJECTS PAGE
const AllProjects = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // SEARCH FILTER
  const filteredProjects = mockProjects.filter((project) => {
    const skills = Array.isArray(project.skills)
      ? project.skills
      : [];

    const searchText = [
      project.title,
      project.companyName,
      project.location,
      project.category,
      project.description,
      ...skills,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.trim().toLowerCase());
  });

  return (
    <section className="mx-auto min-h-[500px] w-[95%] max-w-7xl bg-white px-4 py-6 sm:px-6 lg:px-8">

      {/* BACK BUTTON */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="text-blue-500 transition hover:underline"
      >
        ← Back
      </button>

      {/* HEADING AND SEARCH */}
      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        {/* HEADING */}
        <div>
          <h1 className="font-semibold text-gray-900">
            Trending Projects
          </h1>

          <p className="mt-1 text-gray-500">
            Explore available projects
          </p>
        </div>

        {/* SEARCH BOX */}
        <div className="w-full sm:w-[400px]">
          <div className="flex h-12 items-center rounded-xl border border-gray-300 bg-white px-4 shadow-sm transition focus-within:border-blue-400">

            {/* SEARCH ICON */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-gray-500"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>

            {/* SEARCH INPUT */}
            <input
              type="text"
              placeholder="Search by role, skill or key words"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-full w-full border-0 bg-transparent pl-3 text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
            />
          </div>
        </div>
      </div>

      {/* PROJECT COUNT */}
      <p className="mt-5 text-gray-500">
        Showing {filteredProjects.length} of {mockProjects.length} projects
      </p>

      {/* PROJECT LIST */}
      <div className="mt-2">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))
        ) : (
          /* NO PROJECT FOUND */
          <div className="py-12 text-center">
            <h2 className="font-semibold text-gray-700">
              No Projects Found
            </h2>

            <p className="mt-2 text-gray-500">
              Try searching with another keyword.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

    </section>
  );
};

export default AllProjects;
