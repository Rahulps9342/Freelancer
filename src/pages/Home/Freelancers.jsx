
import React, { useEffect, useMemo, useState } from "react";
import FreelancerCard from "../../component/card/FreelancerCard.jsx";

const Freelancers = ({ freelancers = [] }) => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  // Category filters
  const [category, setCategory] = useState([]);
  const [draftCategory, setDraftCategory] = useState([]);
  const [categorySearch, setCategorySearch] = useState("");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState([
    "Design & Creativity",
  ]);

  // Experience and rating checkboxes
  const [experience, setExperience] = useState([]);
  const [rating, setRating] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // CATEGORY GROUPS
  const categoryGroups = [
    {
      title: "Design & Creativity",
      items: [
        "App Design",
        "UI UX Design",
        "Website Design",
        "Graphic Design",
        "Vector Design",
        "Cartoon Drawing Design",
      ],
    },
    {
      title: "Technologies & Development",
      items: [
        "Web Development",
      ],
    },
  ];

  // CATEGORY MATCHING
  const categoryMapping = {
    "App Design": ["app design"],
    "UI UX Design": ["ui/ux", "ui ux", "ui design", "ux design"],
    "Website Design": ["website design", "web design"],
    "Graphic Design": ["graphic designer", "graphic design"],
    "Vector Design": ["vector design"],
    "Cartoon Drawing Design": ["cartoon drawing design"],
    "Web Development": ["web developer", "web development"],
  };

  // EXPERIENCE OPTIONS
  const experienceOptions = [
    "1-3 Years",
    "3-5 Years",
    "5+ Years",
  ];

  // RATING OPTIONS
  const ratingOptions = [
    { label: "5 Stars", value: 5 },
    { label: "4.5 Stars & Above", value: 4.5 },
    { label: "4 Stars & Above", value: 4 },
    { label: "3 Stars & Above", value: 3 },
  ];

  // UNIQUE LOCATIONS
  const locations = useMemo(
    () => [
      ...new Set(
        freelancers
          .map((item) => item.location)
          .filter(Boolean)
      ),
    ],
    [freelancers]
  );

  // OPEN CATEGORY MODAL
  const openCategoryModal = () => {
    setDraftCategory([...category]);
    setCategorySearch("");
    setShowCategoryModal(true);
  };

  // CATEGORY CHECKBOX
  const toggleCategory = (item) => {
    setDraftCategory((prev) =>
      prev.includes(item)
        ? prev.filter((cat) => cat !== item)
        : [...prev, item]
    );
  };

  // EXPAND / COLLAPSE CATEGORY GROUP
  const toggleGroup = (group) => {
    setExpandedGroups((prev) =>
      prev.includes(group)
        ? prev.filter((item) => item !== group)
        : [...prev, group]
    );
  };

  // APPLY CATEGORY
  const applyCategory = () => {
    setCategory([...draftCategory]);
    setCurrentPage(1);
    setShowCategoryModal(false);
  };

  // CANCEL CATEGORY
  const cancelCategory = () => {
    setDraftCategory([...category]);
    setShowCategoryModal(false);
  };

  // CATEGORY SEARCH
  const filteredCategoryGroups = categoryGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.toLowerCase().includes(
          categorySearch.toLowerCase().trim()
        )
      ),
    }))
    .filter(
      (group) =>
        group.items.length > 0 ||
        group.title.toLowerCase().includes(
          categorySearch.toLowerCase().trim()
        )
    );

  // EXPERIENCE CHECKBOX
  const toggleExperience = (item) => {
    setExperience((prev) =>
      prev.includes(item)
        ? prev.filter((value) => value !== item)
        : [...prev, item]
    );
    setCurrentPage(1);
  };

  // RATING CHECKBOX
  const toggleRating = (value) => {
    setRating((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
    setCurrentPage(1);
  };

  // SEARCH AND FILTER FREELANCERS
  const filteredFreelancers = useMemo(() => {
    return freelancers.filter((freelancer) => {
      const searchValue = search.toLowerCase().trim();

      // SEARCH
      const matchesSearch =
        !searchValue ||
        freelancer.name?.toLowerCase().includes(searchValue) ||
        freelancer.category?.toLowerCase().includes(searchValue) ||
        freelancer.location?.toLowerCase().includes(searchValue) ||
        freelancer.skills?.some((skill) =>
          String(skill).toLowerCase().includes(searchValue)
        );

      // LOCATION
      const matchesLocation =
        !location ||
        freelancer.location?.toLowerCase() ===
          location.toLowerCase();

      // CATEGORY
      const matchesCategory =
        category.length === 0 ||
        category.some((selected) => {
          const keywords = categoryMapping[selected] || [];

          return keywords.some((keyword) =>
            [
              freelancer.category || "",
              ...(freelancer.skills || []),
            ].some((value) =>
              String(value).toLowerCase().includes(keyword)
            )
          );
        });

      // EXPERIENCE
      const matchesExperience =
        experience.length === 0 ||
        experience.includes(freelancer.experience);

      // RATING
      const matchesRating =
        rating.length === 0 ||
        rating.some(
          (value) => Number(freelancer.rating) >= value
        );

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesExperience &&
        matchesRating
      );
    });
  }, [
    freelancers,
    search,
    location,
    category,
    experience,
    rating,
  ]);

  // PAGINATION
  const totalPages = Math.ceil(
    filteredFreelancers.length / itemsPerPage
  );

  useEffect(() => {
    setCurrentPage((prev) =>
      Math.min(prev, Math.max(totalPages, 1))
    );
  }, [totalPages]);

  const currentFreelancers = filteredFreelancers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const changePage = (page) => {
    setCurrentPage(
      Math.max(1, Math.min(page, Math.max(totalPages, 1)))
    );
  };

  // RESET ALL FILTERS
  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setCategory([]);
    setDraftCategory([]);
    setCategorySearch("");
    setExperience([]);
    setRating([]);
    setCurrentPage(1);
  };

  return (
    <section className="w-full min-h-screen bg-white py-6">

      <div className="max-w-[1250px] mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-5">

          {/* LEFT FILTER SIDEBAR */}
          <aside className="w-full">

            <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">

              {/* FILTER HEADER */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">

                <h3 className="text-base font-medium text-gray-800">
                  Filter
                </h3>

                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-500 hover:underline"
                >
                  Reset
                </button>

              </div>

              {/* CATEGORY BUTTON */}
              <div className="border-b border-gray-100">

                <button
                  onClick={openCategoryModal}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50"
                >
                  <span className="text-sm text-gray-800">
                    Categories
                    {category.length > 0 && (
                      <span className="ml-2 text-blue-600">
                        ({category.length})
                      </span>
                    )}
                  </span>

                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm9-2h7v7h-7v-7zm2 2v3h3v-3h-3z" />
                  </svg>

                </button>

              </div>

              {/* EXPERIENCE CHECKBOXES */}
              <div className="border-b border-gray-100">

                <div className="px-4 py-4">

                  <h4 className="text-sm font-medium text-gray-800 mb-4">
                    Experience
                  </h4>

                  <div className="space-y-3">

                    {experienceOptions.map((item) => (

                      <label
                        key={item}
                        className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
                      >

                        <input
                          type="checkbox"
                          checked={experience.includes(item)}
                          onChange={() => toggleExperience(item)}
                          className="w-4 h-4 accent-blue-600 cursor-pointer"
                        />

                        {item}

                      </label>

                    ))}

                  </div>

                </div>

              </div>

              {/* RATING CHECKBOXES */}
              <div>

                <div className="px-4 py-4">

                  <h4 className="text-sm font-medium text-gray-800 mb-4">
                    Rating
                  </h4>

                  <div className="space-y-3">

                    {ratingOptions.map((item) => (

                      <label
                        key={item.value}
                        className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
                      >

                        <input
                          type="checkbox"
                          checked={rating.includes(item.value)}
                          onChange={() => toggleRating(item.value)}
                          className="w-4 h-4 accent-blue-600 cursor-pointer"
                        />

                        <span>
                          {item.label}
                        </span>

                      </label>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          </aside>

          {/* RIGHT CONTENT */}
          <main className="min-w-0">

            {/* SEARCH AND LOCATION */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">

              {/* SEARCH */}
              <div className="relative">

                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                  <path d="m16 16 4 4" strokeWidth="1.8" />
                </svg>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by role, location, Skills"
                  className="w-full h-12 pl-10 pr-4 text-sm border border-gray-100 rounded-xl shadow-sm outline-none focus:border-blue-400"
                />

              </div>

              {/* LOCATION DROPDOWN */}
              <div className="relative">

                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="10" r="2.5" strokeWidth="1.8" />
                </svg>

                <select
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full h-12 pl-10 pr-4 text-sm border border-gray-100 rounded-xl shadow-sm outline-none focus:border-blue-400 bg-white"
                >

                  <option value="">
                    Search by Locations
                  </option>

                  {locations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            {/* RESULT COUNT */}
            <div className="flex items-center justify-between mb-4">

              <p className="text-sm text-gray-500">
                {filteredFreelancers.length} freelancers found
              </p>

              <button
                onClick={clearFilters}
                className="text-sm text-blue-500 hover:underline"
              >
                Clear Filters
              </button>

            </div>

            {/* FREELANCER CARDS */}
            {currentFreelancers.length > 0 ? (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">

                {currentFreelancers.map((freelancer) => (

                  <FreelancerCard
                    key={freelancer.id}
                    freelancer={freelancer}
                  />

                ))}

              </div>

            ) : (

              <div className="bg-white border border-gray-100 rounded-xl p-12 text-center">

                <h3 className="text-base font-semibold text-gray-800">
                  No freelancers found
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-4 text-sm text-blue-500"
                >
                  Clear all filters
                </button>

              </div>

            )}

            {/* PAGINATION */}
            {totalPages > 1 && (

              <div className="flex items-center justify-center gap-2 mt-8">

                <button
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-blue-500 text-white disabled:opacity-40"
                >
                  ‹
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (

                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`w-9 h-9 rounded-md text-xs ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>

                ))}

                <button
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-blue-500 text-white disabled:opacity-40"
                >
                  ›
                </button>

              </div>

            )}

          </main>

        </div>

      </div>

      {/* CATEGORY POPUP */}
      {showCategoryModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={cancelCategory}
        >

          <div
            className="bg-white w-full max-w-[420px] h-[480px] rounded-xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between px-4 py-3">

              <h2 className="text-xl font-semibold text-gray-900">
                Categories
              </h2>

              <button
                onClick={cancelCategory}
                className="text-gray-400 hover:text-gray-700 text-2xl"
              >
                ×
              </button>

            </div>

            {/* SEARCH CATEGORY */}
            <div className="px-3 pb-3">

              <div className="relative">

                <input
                  type="text"
                  autoFocus
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Search by Categories"
                  className="w-full h-9 px-3 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-500"
                />

              </div>

            </div>

            {/* CATEGORY ACCORDION */}
            <div className="flex-1 overflow-y-auto">

              {filteredCategoryGroups.length > 0 ? (

                filteredCategoryGroups.map((group) => {

                  const isExpanded =
                    categorySearch.trim() !== "" ||
                    expandedGroups.includes(group.title);

                  return (

                    <div
                      key={group.title}
                      className="border-b border-gray-100"
                    >

                      {/* GROUP TITLE */}
                      <button
                        onClick={() => toggleGroup(group.title)}
                        className="w-full flex items-center justify-between px-3 py-3 text-left hover:bg-gray-50"
                      >

                        <span className="text-sm font-medium text-gray-800">
                          {group.title}
                        </span>

                        <svg
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="m6 9 6 6 6-6"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                      </button>

                      {/* SUBCATEGORY CHECKBOXES */}
                      {isExpanded && (

                        <div className="px-4 pb-3 space-y-3">

                          {group.items.map((item) => (

                            <label
                              key={item}
                              className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                            >

                              <input
                                type="checkbox"
                                checked={draftCategory.includes(item)}
                                onChange={() => toggleCategory(item)}
                                className="w-4 h-4 accent-blue-600"
                              />

                              {item}

                            </label>

                          ))}

                        </div>

                      )}

                    </div>

                  );
                })

              ) : (

                <p className="text-sm text-gray-400 text-center py-8">
                  No categories found
                </p>

              )}

            </div>

            {/* MODAL FOOTER */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">

              <span className="text-xs text-gray-500">
                {draftCategory.length} selected
              </span>

              <button
                onClick={applyCategory}
                className="px-10 py-2.5 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300"
                disabled={draftCategory.length === 0 && category.length === 0}
              >
                Apply
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
};

export default Freelancers;
