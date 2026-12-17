
import React, { useEffect, useMemo, useRef, useState } from "react";
import FreelancerCard from "../../components/card/FreelancerCard.jsx";

// FREELANCER DATA
const freelancersData = [
  {
    id: 1,
    name: "Arun Kumar",
    avatar: "https://i.pravatar.cc/150?img=12",
    coverImage: "https://picsum.photos/seed/design-cover/500/250",
    category: "UI/UX Designer",
    location: "Coimbatore, Tamil Nadu",
    isAvailable: true,
    totalJobs: 42,
    completedPercent: 95,
    rating: 4.9,
    experience: "3-5 Years",
    skills: ["Figma", "Photoshop", "Adobe XD", "Prototyping"],
    href: "/freelancers/1",
  },
  {
    id: 2,
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/150?img=47",
    coverImage: "https://picsum.photos/seed/development-cover/500/250",
    category: "Full Stack Developer",
    location: "Chennai, Tamil Nadu",
    isAvailable: true,
    totalJobs: 36,
    completedPercent: 92,
    rating: 4.8,
    experience: "3-5 Years",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    href: "/freelancers/2",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    avatar: "https://i.pravatar.cc/150?img=33",
    coverImage: "https://picsum.photos/seed/marketing-cover/500/250",
    category: "Digital Marketing Specialist",
    location: "Bengaluru, Karnataka",
    isAvailable: false,
    totalJobs: 58,
    completedPercent: 97,
    rating: 4.9,
    experience: "5+ Years",
    skills: [
      "SEO",
      "Google Ads",
      "Content Marketing",
      "Analytics",
      "AI",
      "New Skill",
    ],
    href: "/freelancers/3",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    avatar: "https://i.pravatar.cc/150?img=44",
    coverImage: "https://picsum.photos/seed/graphic-design-cover/500/250",
    category: "Graphic Designer",
    location: "Hyderabad, Telangana",
    isAvailable: true,
    totalJobs: 29,
    completedPercent: 90,
    rating: 4.7,
    experience: "1-3 Years",
    skills: ["Illustrator", "Photoshop", "Canva", "Branding"],
    href: "/freelancers/4",
  },
   {
    id: 5,
    name: "Arun Kumar",
    avatar: "https://i.pravatar.cc/150?img=12",
    coverImage: "https://picsum.photos/seed/design-cover/500/250",
    category: "UI/UX Designer",
    location: "Coimbatore, Tamil Nadu",
    isAvailable: true,
    totalJobs: 42,
    completedPercent: 95,
    rating: 4.9,
    experience: "3-5 Years",
    skills: ["Figma", "Photoshop", "Adobe XD", "Prototyping"],
    href: "/freelancers/1",
  },
  {
    id: 6,
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/150?img=47",
    coverImage: "https://picsum.photos/seed/development-cover/500/250",
    category: "Full Stack Developer",
    location: "Chennai, Tamil Nadu",
    isAvailable: true,
    totalJobs: 36,
    completedPercent: 92,
    rating: 4.8,
    experience: "3-5 Years",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    href: "/freelancers/2",
  },
];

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
      "Frontend Development",
      "Backend Development",
      "Full Stack Development",
      "Mobile App Development",
    ],
  },
  {
    title: "Marketing",
    items: [
      "Digital Marketing",
      "SEO",
      "Social Media Marketing",
    ],
  },
  {
    title: "Writing & Translation",
    items: ["Content Writing", "Blog Writing", "Copywriting"],
  },
];

// CATEGORY MAPPING
const categoryMapping = {
  "App Design": ["app design"],
  "UI UX Design": ["ui/ux", "ui ux", "ui design", "ux design"],
  "Website Design": ["website design", "web design", "web developer"],
  "Graphic Design": ["graphic designer", "graphic design"],
  "Vector Design": ["vector design"],
  "Cartoon Drawing Design": ["cartoon drawing design"],
  "Web Development": ["web developer", "web development"],
  "Frontend Development": ["frontend development", "react"],
  "Backend Development": ["backend development", "node.js"],
  "Full Stack Development": ["full stack"],
  "Mobile App Development": ["mobile app development"],
  "Digital Marketing": ["digital marketing"],
  SEO: ["seo"],
  "Social Media Marketing": ["social media marketing"],
  "Content Writing": ["content writer", "content writing"],
  "Blog Writing": ["blog writing"],
  Copywriting: ["copywriting"],
};

const normalizeFreelancer = (freelancer) => ({
  ...freelancer,
  coverImage: freelancer.coverImage ?? freelancer.cover,
  isAvailable: freelancer.isAvailable ?? freelancer.available,
  totalJobs: freelancer.totalJobs ?? freelancer.jobs,
  completedPercent: freelancer.completedPercent ?? freelancer.completed,
  skills: Array.isArray(freelancer.skills) ? freelancer.skills : [],
});

export default function AllFreelancers({
  freelancers = freelancersData,
}) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  // SEARCH AND LOCATION DROPDOWN
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);

  const searchRef = useRef(null);
  const locationRef = useRef(null);

  // CATEGORY STATES
  const [category, setCategory] = useState([]);
  const [draftCategory, setDraftCategory] = useState([]);
  const [categorySearch, setCategorySearch] = useState("");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState([
    "Design & Creativity",
  ]);

  // EXPERIENCE AND RATING STATES
  const [experience, setExperience] = useState([]);
  const [rating, setRating] = useState([]);
  const [showExperience, setShowExperience] = useState(false);
  const [showRating, setShowRating] = useState(false);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const experienceOptions = ["1-3 Years", "3-5 Years", "5+ Years"];

  const ratingOptions = [
    { label: "5 Stars", value: 5 },
    { label: "4.5 Stars & Above", value: 4.5 },
    { label: "4 Stars & Above", value: 4 },
    { label: "3 Stars & Above", value: 3 },
  ];

  // NORMALIZE DATA
  const normalizedFreelancers = useMemo(
    () =>
      (Array.isArray(freelancers) ? freelancers : []).map(
        normalizeFreelancer
      ),
    [freelancers]
  );

  // UNIQUE LOCATIONS
  const locations = useMemo(
    () => [
      ...new Set(
        normalizedFreelancers
          .map((item) => item.location)
          .filter(Boolean)
      ),
    ],
    [normalizedFreelancers]
  );

  // SEARCH SUGGESTIONS
  const searchSuggestions = useMemo(() => {
    const allCategories = categoryGroups.flatMap(
      (group) => group.items
    );

    const value = search.toLowerCase().trim();

    if (!value) return allCategories;

    return allCategories.filter((item) =>
      item.toLowerCase().includes(value)
    );
  }, [search]);

  // LOCATION SUGGESTIONS
  const locationSuggestions = useMemo(() => {
    const value = location.toLowerCase().trim();

    if (!value) return locations;

    return locations.filter((item) =>
      item.toLowerCase().includes(value)
    );
  }, [locations, location]);

  // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!searchRef.current?.contains(event.target)) {
        setShowSearchSuggestions(false);
      }

      if (!locationRef.current?.contains(event.target)) {
        setShowLocationSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
        ? prev.filter((value) => value !== item)
        : [...prev, item]
    );
  };

  // EXPAND CATEGORY GROUP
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
    setShowCategoryModal(false);
  };

  // CATEGORY SEARCH
  const filteredCategoryGroups = categoryGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.toLowerCase().includes(categorySearch.toLowerCase().trim())
      ),
    }))
    .filter((group) => group.items.length > 0);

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

  // SEARCH AND FILTER
  const filteredFreelancers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();
    const searchKeywords = categoryMapping[search.trim()] || [];

    return normalizedFreelancers.filter((freelancer) => {
      const searchableValues = [
        freelancer.category || "",
        ...freelancer.skills,
      ];

      const matchesSearch =
        !searchValue ||
        freelancer.name?.toLowerCase().includes(searchValue) ||
        freelancer.category?.toLowerCase().includes(searchValue) ||
        freelancer.location?.toLowerCase().includes(searchValue) ||
        freelancer.skills.some((skill) =>
          String(skill).toLowerCase().includes(searchValue)
        ) ||
        searchKeywords.some((keyword) =>
          searchableValues.some((value) =>
            String(value).toLowerCase().includes(keyword)
          )
        );

      const matchesCategory =
        category.length === 0 ||
        category.some((selected) => {
          const keywords = categoryMapping[selected] || [];

          return keywords.some((keyword) =>
            searchableValues.some((value) =>
              String(value).toLowerCase().includes(keyword)
            )
          );
        });

      const matchesLocation =
        !location ||
        freelancer.location?.toLowerCase() === location.toLowerCase();

      const matchesExperience =
        experience.length === 0 ||
        experience.includes(freelancer.experience);

      const matchesRating =
        rating.length === 0 ||
        rating.some(
          (value) => Number(freelancer.rating) >= value
        );

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation &&
        matchesExperience &&
        matchesRating
      );
    });
  }, [
    normalizedFreelancers,
    search,
    category,
    location,
    experience,
    rating,
  ]);

  // PAGINATION
  const totalPages = Math.ceil(
    filteredFreelancers.length / itemsPerPage
  );

  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  const currentFreelancers = filteredFreelancers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // PAGINATION NUMBERS
  const getPages = () => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, 5];
    }

    if (currentPage >= totalPages - 2) {
      return [
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      currentPage - 2,
      currentPage - 1,
      currentPage,
      currentPage + 1,
      currentPage + 2,
    ];
  };

  // RESET ALL FILTERS
  const clearFilters = () => {
    setSearch("");
    setCategory([]);
    setDraftCategory([]);
    setCategorySearch("");
    setLocation("");
    setExperience([]);
    setRating([]);
    setShowExperience(false);
    setShowRating(false);
    setShowCategoryModal(false);
    setShowSearchSuggestions(false);
    setShowLocationSuggestions(false);
    setExpandedGroups(["Design & Creativity"]);
    setCurrentPage(1);
  };

  // SELECT SEARCH SUGGESTION
  const selectSearchSuggestion = (item) => {
    setSearch(item);
    setCurrentPage(1);
    setShowSearchSuggestions(false);
  };

  // SELECT LOCATION SUGGESTION
  const selectLocationSuggestion = (item) => {
    setLocation(item);
    setCurrentPage(1);
    setShowLocationSuggestions(false);
  };

  return (
    <section className="w-full min-h-screen bg-white py-6">
      <div className="max-w-[1250px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4">

          {/* LEFT FILTER SIDEBAR */}
          <aside className="w-full lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden">

              {/* FILTER HEADER */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
                <h3 className="text-sm font-medium text-gray-800">
                  Filter
                </h3>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm text-blue-500 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* CATEGORIES */}
              <div className="border-b border-gray-100">
                <button
                  type="button"
                  onClick={openCategoryModal}
                  className="w-full flex justify-between items-center px-4 py-4 hover:bg-gray-50"
                >
                  <span className="text-sm font-medium text-gray-800">
                    Categories
                    {category.length > 0 && (
                      <span className="ml-2 text-blue-600">
                        ({category.length})
                      </span>
                    )}
                  </span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#292442]"
                  >
                    <circle cx="5" cy="5" r="1.8" />
                    <circle cx="12" cy="5" r="1.8" />
                    <circle cx="19" cy="5" r="1.8" />
                    <circle cx="5" cy="12" r="1.8" />
                    <circle cx="12" cy="12" r="1.8" />
                    <circle cx="19" cy="12" r="1.8" />
                    <circle cx="5" cy="19" r="1.8" />
                    <circle cx="12" cy="19" r="1.8" />
                    <circle cx="19" cy="19" r="1.8" />
                  </svg>
                </button>
              </div>

              {/* EXPERIENCE */}
              <div className="border-b border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowExperience(!showExperience)}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50"
                >
                  <span className="text-sm font-medium text-gray-800">
                    Experience
                    {experience.length > 0 && (
                      <span className="ml-2 text-blue-600">
                        ({experience.length})
                      </span>
                    )}
                  </span>

                  <svg
                    className={`w-4 h-4 transition-transform ${
                      showExperience ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {showExperience && (
                  <div className="px-4 pb-4 space-y-3">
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
                )}
              </div>

              {/* RATING */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowRating(!showRating)}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50"
                >
                  <span className="text-sm font-medium text-gray-800">
                    Rating
                    {rating.length > 0 && (
                      <span className="ml-2 text-blue-600">
                        ({rating.length})
                      </span>
                    )}
                  </span>

                  <svg
                    className={`w-4 h-4 transition-transform ${
                      showRating ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {showRating && (
                  <div className="px-4 pb-4 space-y-3">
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
                        {item.label}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="min-w-0">

            {/* SEARCH AND LOCATION */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">

              {/* SEARCH INPUT */}
              <div className="relative" ref={searchRef}>
                <div className="relative">
                  <svg
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                    <path d="m16 16 4 4" strokeWidth="1.8" />
                  </svg>

                  <input
                    type="text"
                    placeholder="Search by role, location, Skills"
                    value={search}
                    onFocus={() => {
                      setShowSearchSuggestions(true);
                      setShowLocationSuggestions(false);
                    }}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                      setShowSearchSuggestions(true);
                    }}
                    className="w-full h-12 rounded-xl border border-gray-200 shadow-sm pl-11 pr-4 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                {/* SEARCH SUGGESTIONS */}
                {showSearchSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                    {searchSuggestions.length > 0 ? (
                      searchSuggestions.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => selectSearchSuggestion(item)}
                          className="w-full flex items-center gap-4 px-4 py-3 text-left text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        >
                          <svg
                            className="w-5 h-5 text-gray-800 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                            <path d="m16 16 4 4" strokeWidth="1.8" />
                          </svg>
                          {item}
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-4 text-sm text-gray-400">
                        No suggestions found
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* LOCATION INPUT */}
              <div className="relative" ref={locationRef}>
                <div className="relative">
                  <svg
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 pointer-events-none"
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

                  <input
                    type="text"
                    placeholder="Search by Location"
                    value={location}
                    onFocus={() => {
                      setShowLocationSuggestions(true);
                      setShowSearchSuggestions(false);
                    }}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setCurrentPage(1);
                      setShowLocationSuggestions(true);
                    }}
                    className="w-full h-12 rounded-xl border border-gray-200 shadow-sm pl-11 pr-4 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                {/* LOCATION SUGGESTIONS */}
                {showLocationSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                    {locationSuggestions.length > 0 ? (
                      locationSuggestions.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => selectLocationSuggestion(item)}
                          className="w-full flex items-center gap-4 px-4 py-3 text-left text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        >
                          <svg
                            className="w-5 h-5 text-gray-800 shrink-0"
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
                          {item}
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-4 text-sm text-gray-400">
                        No locations found
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RESULT COUNT */}
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm text-gray-500">
                {filteredFreelancers.length} freelancers found
              </p>

              <button
                type="button"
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
              <div className="rounded-xl border border-gray-100 p-10 text-center">
                <h3 className="text-base font-semibold text-gray-800">
                  No freelancers found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 text-sm text-blue-500 hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-blue-500 text-white disabled:opacity-40"
                >
                  ‹
                </button>

                {getPages().map((page) => (
                  <button
                    type="button"
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-md text-xs ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {totalPages > 5 &&
                  currentPage < totalPages - 2 && (
                    <span className="text-gray-400 text-xs px-1">
                      ...
                    </span>
                  )}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-blue-500 text-white disabled:opacity-40"
                >
                  ›
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* CATEGORY POPUP MODAL */}
      {showCategoryModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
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
                type="button"
                onClick={cancelCategory}
                className="text-gray-400 hover:text-gray-800 text-2xl"
              >
                ×
              </button>
            </div>

            {/* CATEGORY SEARCH */}
            <div className="px-3 pb-3">
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                  <path d="m16 16 4 4" strokeWidth="1.8" />
                </svg>

                <input
                  type="text"
                  autoFocus
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Search by Categories"
                  className="w-full h-9 pl-9 pr-3 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* CATEGORY LIST */}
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
                      <button
                        type="button"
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

                      {isExpanded && (
                        <div className="px-4 pb-4 space-y-3">
                          {group.items.map((item) => (
                            <label
                              key={item}
                              className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-blue-600"
                            >
                              <input
                                type="checkbox"
                                checked={draftCategory.includes(item)}
                                onChange={() => toggleCategory(item)}
                                className="w-4 h-4 accent-blue-600 cursor-pointer"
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

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={cancelCategory}
                  className="px-5 py-2.5 text-sm text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={applyCategory}
                  className="px-8 py-2.5 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
