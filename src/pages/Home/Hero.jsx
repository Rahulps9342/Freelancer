
import icons from "../../config/Icons";
import images from "../../config/Images";
import useHomeModeStore from "../../store/HomeModeStore";
import userProfileStore from "../../store/UserProfileStore";
import VerifyBanner from "../../components/modals/VerifyBanner";
import { useState, useRef, useEffect } from "react";

const Hero = () => {
  const homeMode = useHomeModeStore((state) => state.homeMode);

  const isAuthenticated = userProfileStore(
    (state) => state.isAuthenticated
  );

  // Search states
  const [searchValue, setSearchValue] = useState("");
  const [locationValue, setLocationValue] = useState("");

  // Dropdown states
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  // Ref for search section
  const searchRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
        setShowLocationDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Category data
  const categories = [
    {
      title: "Graphic Design",
      icon: "🎨",
      items: [
        "App Design",
        "Brand Style Guide",
        "Logo Design",
        "Website Design",
      ],
    },
    {
      title: "Photography & Edits",
      icon: "📷",
      items: [
        "App Design",
        "Brand Style Guide",
        "Logo Design",
        "Website Design",
      ],
    },
    {
      title: "Programming & Tech",
      icon: "💻",
      items: [
        "App Design",
        "Brand Style Guide",
        "Logo Design",
        "Website Design",
      ],
    },
    {
      title: "Advertisement & Sale",
      icon: "📢",
      items: [
        "App Design",
        "Brand Style Guide",
        "Logo Design",
        "Website Design",
      ],
    },
  ];

  // Location data
  const locations = [
    "Coimbatore, Tamil Nadu",
    "Chennai, Tamil Nadu",
    "Bengaluru, Karnataka",
    "Hyderabad, Telangana",
    "Mumbai, Maharashtra",
    "Delhi, India",
  ];

  // Filter locations
  const filteredLocations = locations.filter((location) =>
    location.toLowerCase().includes(locationValue.toLowerCase())
  );

  // Hero content based on home mode
  const heroContent =
    homeMode === "freelancer"
      ? {
          title: "Find the Perfect Work Opportunities That Match Your Skills",
          description:
            "Connect with skilled professionals from around the world and bring your projects to life — on time and on budget.",
          searchPlaceholder: "Search by project, skill or keywords",
          locationPlaceholder: "Search by Locations",
          popularSearch: "Web Development, UI UX Design",
          buttonText: "Find project",
          buttonLink: "/projects",
          image: images.Hero,
          imageAlt: "Freelancer working on a laptop",
        }
      : {
          title: "Hire top Freelancers. Get Work Done Faster.",
          description:
            "Connect with skilled professionals from around the world and bring your projects to life — on time and on budget.",
          searchPlaceholder: "Search by role, skill or key words",
          locationPlaceholder: "Search by Locations",
          popularSearch: "UI UX Designer, Full stock Developer",
          buttonText: "Post project",
          buttonLink: "/post-project",
          image: images.Hero1,
          imageAlt: "Client connecting with freelancers",
        };

  // Search submit
  const handleSearch = (e) => {
    e.preventDefault();

    setShowDropdown(false);
    setShowLocationDropdown(false);

    console.log("Search:", searchValue);
    console.log("Location:", locationValue);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-r from-sky-50 via-emerald-50 to-amber-50">

      {/* Soft color blobs */}
      <div className="pointer-events-none absolute -right-20 top-0 h-full w-2/3 bg-gradient-to-l from-orange-100/70 via-yellow-50/60 to-transparent" />

      <div className="pointer-events-none absolute -left-10 top-0 h-full w-1/3 bg-gradient-to-r from-blue-100/60 to-transparent" />

      {/* Faint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url(${images.GridBackground})`,
          backgroundRepeat: "repeat",
          backgroundSize: "contain",
        }}
      />

      <div className="relative mx-auto w-[95%] px-4 pb-10 pt-5 sm:px-6 lg:px-8">

        <VerifyBanner />

        {/* Search Section */}
        <div ref={searchRef} className="relative z-30 mt-4">

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-2 rounded-2xl bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:py-2 sm:pl-5 sm:pr-2"
          >

            {/* Category Search */}
            <div className="relative flex flex-1 items-center gap-3">

              <img
                src={icons.SearchIcon}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />

              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => {
                  setShowDropdown(true);
                  setShowLocationDropdown(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setShowDropdown(false);
                  }
                }}
                placeholder={heroContent.searchPlaceholder}
                className="w-full bg-transparent text-base text-gray-800 placeholder-gray-500 outline-none"
              />

              {/* Category Mega Dropdown */}
              {showDropdown && (
                <div className="absolute left-0 top-full z-50 mt-4 w-full min-w-[280px] rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:w-[520px] sm:p-8">

                  <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">

                    {categories.map((category) => (
                      <div key={category.title}>

                        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                          <span className="text-base">
                            {category.icon}
                          </span>
                          {category.title}
                        </h3>

                        <div className="flex flex-col gap-2">
                          {category.items.map((item, index) => (
                            <button
                              key={`${item}-${index}`}
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setSearchValue(item);
                                setShowDropdown(false);
                              }}
                              className="w-fit cursor-pointer text-left text-sm text-gray-500 transition hover:text-blue-600"
                            >
                              {item}
                            </button>
                          ))}
                        </div>

                      </div>
                    ))}

                  </div>
                </div>
              )}

            </div>

            {/* Divider */}
            <span className="h-px w-full bg-gray-300 sm:mx-4 sm:h-7 sm:w-px" />

            {/* Location Search */}
            <div className="relative flex flex-1 items-center gap-3">

              <img
                src={icons.LocationIcon}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />

              <input
                type="text"
                value={locationValue}
                onChange={(e) => setLocationValue(e.target.value)}
                onFocus={() => {
                  setShowLocationDropdown(true);
                  setShowDropdown(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setShowLocationDropdown(false);
                  }
                }}
                placeholder={heroContent.locationPlaceholder}
                className="w-full bg-transparent text-base text-gray-800 placeholder-gray-500 outline-none"
              />

              {/* Location Dropdown */}
              {showLocationDropdown && (
                <div className="absolute left-0 top-full z-50 mt-4 w-full min-w-[250px] rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">

                  <h3 className="mb-4 text-sm font-semibold text-gray-900">
                    Popular Locations
                  </h3>

                  <div className="flex max-h-64 flex-col gap-3 overflow-y-auto">

                    {filteredLocations.length > 0 ? (
                      filteredLocations.map((location) => (
                        <button
                          key={location}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setLocationValue(location);
                            setShowLocationDropdown(false);
                          }}
                          className="flex cursor-pointer items-center gap-3 text-left text-sm text-gray-500 transition hover:text-blue-600"
                        >
                          <img
                            src={icons.LocationIcon}
                            alt=""
                            className="h-4 w-4 object-contain"
                          />
                          {location}
                        </button>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">
                        No locations found
                      </p>
                    )}

                  </div>
                </div>
              )}

            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="mt-1 cursor-pointer rounded-full bg-blue-500 px-6 py-2 text-base font-medium text-white transition hover:bg-blue-600 sm:ml-3 sm:mt-0"
            >
              Search
            </button>

          </form>
        </div>

        {/* Popular Search */}
        <p className="mt-2 px-2 text-base text-gray-600 sm:px-5">
          <span className="font-semibold text-gray-700">
            Popular Search :
          </span>{" "}
          {heroContent.popularSearch}
        </p>

        {/* Hero Content */}
        <div className="mt-0 flex flex-col items-center gap-8 md:mt-0 md:flex-row md:gap-6">

          {/* Left Content */}
          <div className="w-full md:w-[60%]">

            <h1 className="text-3xl font-semibold leading-snug text-gray-900 sm:text-3xl md:max-w-xl">
              {heroContent.title}
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-700">
              {heroContent.description}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">

              {homeMode === "client" && isAuthenticated && (
                <a
                  href="/freelancers"
                  className="mt-6 inline-block w-full rounded-full bg-blue-500 px-14 py-2.5 text-center text-base font-medium text-white transition hover:bg-blue-600 sm:w-auto"
                >
                  Hire freelancer
                </a>
              )}

              <a
                href={heroContent.buttonLink}
                className={`mt-6 inline-block w-full rounded-full px-14 py-2.5 text-center text-base font-medium transition sm:w-auto ${
                  homeMode === "client" && isAuthenticated
                    ? "border border-black bg-transparent text-black"
                    : "bg-blue-500 text-white hover:bg-blue-600"
                }`}
              >
                {heroContent.buttonText}
              </a>

            </div>
          </div>

          {/* Right Image */}
          <div className="flex w-full items-center justify-center md:w-[40%] md:justify-end">

            <img
              src={heroContent.image}
              alt={heroContent.imageAlt}
              className="h-[300px] w-full max-w-md object-contain sm:h-[380px] md:h-[500px] md:w-full md:max-w-none"
            />

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
