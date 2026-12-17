
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { mockProjects } from "./AllProjects";

const ProjectDetails = () => {

  // Get project ID from URL
  const { id } = useParams();

  // Navigation
  const navigate = useNavigate();

  // Find selected project
  const project = mockProjects.find(
    (item) => item.id === Number(id)
  );

  // Save job state
  const [isSaved, setIsSaved] = useState(() => {
    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    return savedJobs.includes(Number(id));
  });

  // Share project
  const handleShare = async () => {
    const shareUrl = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: `Check out this project: ${project.title}`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        window.alert("Project link copied successfully!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        window.alert("Unable to share this project.");
      }
    }
  };

  // Save / Unsave job
  const handleSaveJob = () => {
    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    let updatedJobs;

    if (isSaved) {
      updatedJobs = savedJobs.filter(
        (jobId) => jobId !== Number(id)
      );
    } else {
      updatedJobs = [
        ...new Set([...savedJobs, Number(id)])
      ];
    }

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );

    setIsSaved(!isSaved);
  };

  // Project not found
  if (!project) {
    return (
      <section className="min-h-[400px] p-10 text-center">

        <h2 className="font-semibold text-gray-800">
          Project Not Found
        </h2>

        <button
          onClick={() => navigate("/projects")}
          className="mt-5 rounded-md bg-blue-500 px-5 py-2 text-white hover:bg-blue-600"
        >
          Back to Projects
        </button>

      </section>
    );
  }

  // Job details data
  const jobDetails = [
    {
      label: "Job role",
      value: project.category,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="h-4 w-4 shrink-0"
        >
          <rect x="4" y="7" width="16" height="13" rx="3" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
          <path d="M4 12h16" />
        </svg>
      ),
    },
    {
      label: "Duration",
      value: project.duration,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="h-4 w-4 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      ),
    },
    {
      label: "People Needs",
      value: project.freelancers,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="h-4 w-4 shrink-0"
        >
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5" />
          <path d="M16 14c3 0 5 1.5 5 4" />
        </svg>
      ),
    },
    {
      label: "Price",
      value: project.budgetType,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="h-4 w-4 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M15 8H10a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H9" />
          <path d="M12 5v14" />
        </svg>
      ),
    },
    {
      label: "Experience",
      value: project.experience || "Not specified",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="h-4 w-4 shrink-0"
        >
          <path d="M12 3l2 3 4-1-1 4 4 2-4 2 1 4-4-1-2 4-2-4-4 1 1-4-4-2 4-2-1-4 4 1z" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      ),
    },
  ];

  return (

    <section className="mx-auto min-h-screen w-full max-w-[1400px] bg-white px-4 py-6 sm:px-6 lg:px-8">

      {/* BACK TO PROJECTS BUTTON */}
      <button
        type="button"
        onClick={() => navigate("/projects")}
        className="mb-5 flex items-center gap-2 text-sm font-medium text-blue-500 transition hover:text-blue-600"
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>

        Back to Projects

      </button>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

        {/* LEFT SECTION */}
        <div className="min-w-0 lg:col-span-2">

          {/* COMPANY HEADER */}
          <div className="mb-5 flex items-center justify-between gap-4">

            <div className="flex min-w-0 items-center gap-4">

              {/* Company Logo */}
              <img
                src={project.companyLogo}
                alt={project.companyName}
                className="h-16 w-16 shrink-0 rounded-full border border-gray-100 object-cover sm:h-[90px] sm:w-[90px]"
              />

              {/* Company Information */}
              <div className="min-w-0">

                <h2 className="truncate text-lg font-semibold text-gray-900 sm:text-2xl">
                  {project.companyName}
                </h2>

                <p className="mt-1 text-sm text-blue-500 sm:text-base">
                  @{project.postedBy}
                </p>

              </div>

            </div>

            {/* SHARE BUTTON */}
            <button
              type="button"
              onClick={handleShare}
              title="Share Project"
              aria-label="Share Project"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-blue-300 text-blue-500 transition hover:bg-blue-50"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 16V3" />
                <path d="m7 8 5-5 5 5" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
              </svg>

            </button>

          </div>

          {/* PROJECT TITLE */}
          <h1 className="text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
            {project.title}
          </h1>

          {/* POSTED INFORMATION */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-red-600 sm:text-sm">

            <span className="flex items-center gap-2">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 shrink-0"
              >
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22l-4-9-9-4z" />
              </svg>

              Posted {project.postedTime} ago

            </span>

            <span className="flex items-center gap-2">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 shrink-0"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              {project.location}

            </span>

          </div>

          {/* JOB DETAILS */}
          <div className="mt-5">

            <h3 className="text-base font-semibold text-gray-900">
              Job Details
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">

              {jobDetails.map((detail, index) => (

                <div key={index} className="min-w-0">

                  <div className="flex items-center gap-2 text-gray-500">

                    {detail.icon}

                    <span className="text-xs sm:text-sm">
                      {detail.label}
                    </span>

                  </div>

                  <p className="mt-3 break-words text-xs font-medium text-green-600 sm:text-sm">
                    {detail.value}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* JOB DESCRIPTION */}
          <div className="mt-7">

            <h3 className="text-base font-semibold text-gray-900">
              Job Description
            </h3>

            <p className="mt-3 whitespace-pre-line text-sm leading-[1.6] text-gray-500">
              {project.description}
            </p>

          </div>

          {/* SKILLS NEEDED */}
          <div className="mt-7">

            <h3 className="text-base font-semibold text-gray-900">
              Skills Needed
            </h3>

            <div className="mt-3 flex flex-wrap gap-3">

              {project.skills?.map((skill, index) => (

                <span
                  key={index}
                  className="min-w-[90px] rounded-full border border-blue-300 bg-blue-50 px-5 py-1.5 text-center text-sm text-blue-500 transition hover:bg-blue-100"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="w-full lg:col-span-1">

          {/* COMPANY PROFILE CARD */}
          <div className="relative rounded-lg border border-gray-200 bg-white px-5 py-9 text-center">

            {/* Company Logo */}
            <img
              src={project.companyLogo}
              alt={project.companyName}
              className="mx-auto h-16 w-16 rounded-full border border-gray-100 object-cover"
            />

            {/* Posted By */}
            <h3 className="mt-3 font-semibold text-gray-900">
              {project.postedBy}
            </h3>

            {/* Company Name */}
            <p className="mt-1 text-sm text-blue-500 underline">
              {project.companyName}
            </p>

            {/* View Company Profile */}
            <button
              type="button"
              onClick={() =>
                window.alert(
                  "Company profile page is not connected yet."
                )
              }
              className="mx-auto mt-4 w-full max-w-[200px] rounded-md bg-blue-500 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
            >
              View Company Profile
            </button>

          </div>

          {/* SEND INTEREST BUTTON */}
          <button
            type="button"
            onClick={() =>
              window.alert("Interest submitted successfully!")
            }
            className="mt-3 w-full rounded-md bg-blue-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            Send Interest
          </button>

          {/* SAVE JOB BUTTON */}
          <button
            type="button"
            onClick={handleSaveJob}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-medium transition ${
              isSaved
                ? "border-blue-500 bg-blue-50 text-blue-600"
                : "border-blue-300 bg-white text-blue-500 hover:bg-blue-50"
            }`}
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
            </svg>

            {isSaved ? "Saved" : "Save Job"}

          </button>

        </div>

      </div>

    </section>
  );
};

export default ProjectDetails;
