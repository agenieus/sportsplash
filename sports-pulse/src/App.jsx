import React, { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const editions = [
    {
      id: 1,
      title: "Special Advance Fixtures",
      date: "August 10, 2025",
      thumbnail: "/fixture-1.jpg",
      pages: ["/fixture-1.jpg", "/edition1.jpg", "/edition2.jpg"],
    },
    {
      id: 2,
      title: "Special Advance Fixtures",
      date: "August 3, 2025",
      thumbnail: "/fixture-2.jpg",
      pages: ["/fixture-2.jpg", "/edition2-page2.jpg", "/edition2-page3.jpg"],
    },
    {
      id: 3,
      title: "Special Advance Fixtures",
      date: "July 27, 2025",
      thumbnail: "/fixture-3.jpg",
      pages: ["/fixture-3.jpg", "/edition3-page2.jpg"],
    },
    {
      id: 4,
      title: "Special Advance Fixtures",
      date: "July 20, 2025",
      thumbnail: "/fixture-4.jpg",
      pages: [
        "/fixture-4.jpg",
        "/edition4-page2.jpg",
        "/edition4-page3.jpg",
        "/edition4-page4.jpg",
        "/edition4-page5.jpg",
      ],
    },
    {
      id: 5,
      title: "Special Advance Fixtures",
      date: "July 13, 2025",
      thumbnail: "/fixture-5.jpg",
      pages: ["/edition5-page1.jpg"],
    },
    {
      id: 6,
      title: "Special Advance Fixtures",
      date: "July 6, 2025",
      thumbnail: "/fixture-6.jpg",
      pages: [
        "/edition6-page1.jpg",
        "/edition6-page2.jpg",
        "/edition6-page3.jpg",
      ],
    },
  ].sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending (latest first)

  const itemsPerPage = 3;
  const totalPages = Math.ceil(editions.length / itemsPerPage);
  const displayedEditions = editions.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const openModal = (edition) => {
    setSelectedEdition({ ...edition, selectedPage: edition.pages[0] });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedEdition(null);
  };

  const changePage = (page) => {
    setSelectedEdition((prev) => ({ ...prev, selectedPage: page }));
  };

  return (
    <div className="bg-gray-900 text-white">
      {/* Navbar */}
      <header className="flex justify-between items-center px-4 py-4 bg-gray-950 md:px-6 fixed w-full top-0 z-20">
        <div className="flex items-center">
          <button
            className="md:hidden text-gray-300 focus:outline-none animate-pulse mr-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-8 h-8 text-green-400 bg-gradient-to-r from-gray-800 to-gray-600 rounded-full p-1 shadow-lg transform hover:scale-110 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
          <div className="text-green-400 font-bold text-xl">SportsPulse</div>
        </div>
        <nav
          className={`flex-col md:flex-row ${isOpen ? "flex" : "hidden"} md:flex absolute md:static top-16 left-0 w-full md:w-auto bg-gray-950 p-6 md:p-0 gap-6 md:gap-6 text-gray-300 shadow-lg md:shadow-none transform transition-all duration-500 ease-out ${
            isOpen
              ? "animate-menuDrop"
              : "opacity-0 -translate-y-full"
          } md:opacity-100 md:translate-y-0`}
        >
          <a
            href="#"
            className="py-3 md:py-0 text-lg md:text-base font-medium hover:text-green-400 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Landing
          </a>
          <a
            href="#"
            className="py-3 md:py-0 text-lg md:text-base font-medium hover:text-green-400 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Publications
          </a>
          <a
            href="#"
            className="py-3 md:py-0 text-lg md:text-base font-medium hover:text-green-400 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Vendors
          </a>
          <a
            href="#"
            className="py-3 md:py-0 text-lg md:text-base font-medium hover:text-green-400 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </a>
          <a
            href="#"
            className="py-3 md:py-0 text-lg md:text-base font-medium hover:text-green-400 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </nav>
        <div className="flex gap-2 items-center md:gap-4">
          <button className="bg-green-500 px-4 py-2 rounded md:px-4 md:py-2 text-white font-semibold hover:bg-green-600 transition-colors">
            Subscribe Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="h-[300px] md:h-[500px] bg-cover bg-center relative mt-16 md:mt-0"
        style={{
          backgroundImage: "url('/football-hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </section>

      {/* Stats Section */}
      <section className="py-6 md:py-12 text-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-8">
          Platform Stats
        </h2>
        <p className="text-gray-400 mb-4 md:mb-8 text-sm md:text-base">
          Real-time subscriber metrics
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-2xl md:max-w-4xl mx-auto">
          <div className="bg-gray-800 p-4 md:p-6 rounded-lg">
            <div className="text-green-400 text-2xl md:text-3xl font-bold">
              47,892
            </div>
            <div className="text-gray-400 text-xs md:text-sm">
              TOTAL ACTIVE SUBSCRIBERS
            </div>
          </div>
          <div className="bg-gray-800 p-4 md:p-6 rounded-lg">
            <div className="text-yellow-400 text-2xl md:text-3xl font-bold">
              1,242
            </div>
            <div className="text-gray-400 text-xs md:text-sm">
              NEW SUBSCRIBERS THIS WEEK
            </div>
          </div>
          <div className="bg-gray-800 p-4 md:p-6 rounded-lg">
            <div className="text-white text-2xl md:text-3xl font-bold">
              09:04
            </div>
            <div className="text-gray-400 text-xs md:text-sm">
              SERVER TIME (WAT)
            </div>
          </div>
        </div>
      </section>

      {/* Publication Archive */}
      <section className="py-12 px-6">
        <h2 className="text-center text-2xl font-bold mb-4">
          Publication Archive
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Browse our past editions and catch up on sports prediction
        </p>
        <div 
          key={currentPage} 
          className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-fadeIn"
        >
          {displayedEditions.map((edition) => (
            <div
              key={edition.id}
              className="relative group bg-gray-800 rounded-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50"
            >
              <img
                src={edition.thumbnail}
                alt={edition.title}
                className="w-full h-[320px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-black/40 backdrop-blur-sm"></div>
              <div className="absolute inset-0 bg-black/70 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-lg font-bold">{edition.title}</h3>
                <p className="text-sm text-gray-400">{edition.date}</p>
                <button
                  className="mt-2 bg-green-500 px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors duration-300"
                  onClick={() => openModal(edition)}
                >
                  View Fixtures
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8 gap-4">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`bg-gray-800 text-green-400 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-700 hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105 ${
              currentPage === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            ← Previous
          </button>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className={`bg-gray-800 text-green-400 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-700 hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105 ${
              currentPage === totalPages - 1 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Next →
          </button>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && selectedEdition && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 overflow-hidden">
          <div className="relative bg-gray-900 w-full h-full md:w-4/5 md:h-4/5 flex flex-col md:flex-row rounded-lg overflow-hidden">
            <div className="flex-1 overflow-auto p-4">
              <img
                src={selectedEdition.selectedPage}
                alt="Full Fixture Page"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="w-full md:w-1/4 bg-gray-800 p-4 overflow-y-auto flex flex-row md:flex-col gap-4">
              {selectedEdition.pages.map((page, i) => (
                <img
                  key={i}
                  src={page}
                  alt={`Page ${i + 1}`}
                  className={`w-20 h-20 object-cover cursor-pointer rounded ${
                    selectedEdition.selectedPage === page
                      ? "border-2 border-green-500"
                      : ""
                  }`}
                  onClick={() => changePage(page)}
                />
              ))}
            </div>
            <button
              className="absolute top-4 right-4 text-white text-4xl font-bold hover:text-green-400 transition-colors"
              onClick={closeModal}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Vendor Network */}
      <section className="py-6 md:py-12 px-4 md:px-6 bg-gray-950">
        <h2 className="text-center text-xl md:text-2xl font-bold mb-2 md:mb-4">
          Our Vendor Network
        </h2>
        <p className="text-center text-gray-400 mb-4 md:mb-8 text-sm md:text-base">
          Connect with trusted sports industry partners
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-2xl md:max-w-5xl mx-auto">
          {[
            {
              name: "Metro Sports Hub",
              phone: "+234 8135 665 450",
              address: "83, Elepo street, Abule Egba, Lagos.",
            },
            {
              name: "Sideline Sport Hub",
              phone: "+234 7012 345 678",
              address: "12, Ogunyemi Road, Ikeja, Lagos.",
            },
            {
              name: "Arena Sports Center",
              phone: "+234 8022 789 123",
              address: "17, Rhythm Road, Victoria Island, Lagos.",
            },
          ].map((vendor, i) => (
            <div
              key={i}
              className="bg-gray-800 p-4 md:p-6 rounded-lg text-center space-y-1 md:space-y-2"
            >
              <h3 className="font-bold text-base md:text-lg">{vendor.name}</h3>
              <p className="text-green-400 text-sm md:text-base">
                {vendor.phone}
              </p>
              <p className="text-gray-400 text-xs md:text-sm">
                {vendor.address}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-4 md:mt-8">
          <button className="bg-green-500 px-3 md:px-4 py-1 md:py-2 rounded">
            View All Vendors →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 md:py-8 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 max-w-2xl md:max-w-6xl mx-auto">
          <div>
            <div className="text-green-400 font-bold text-xl mb-2 md:mb-4">
              SportsPulse
            </div>
            <p className="text-gray-400 text-xs md:text-sm">
              Your weekly source for comprehensive sports coverage, analysis,
              and breaking news from around the world.
            </p>
            <div className="flex gap-2 md:gap-4 mt-2 md:mt-4">
              <a href="#">🌐</a>
              <a href="#">📘</a>
              <a href="#">🐦</a>
              <a href="#">▶️</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-2 md:mb-4">Quick Links</h3>
            <ul className="space-y-1 md:space-y-2 text-gray-400 text-xs md:text-sm">
              <li>
                <a href="#">Latest Publications</a>
              </li>
              <li>
                <a href="#">Archive</a>
              </li>
              <li>
                <a href="#">Vendor Directory</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 md:mb-4">Newsletter</h3>
            <p className="text-gray-400 text-xs md:text-sm mb-2 md:mb-4">
              Subscribe to receive our weekly sports publication directly in
              your inbox.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-1 md:p-2 rounded-l bg-gray-800 border-none focus:outline-none text-xs md:text-sm"
              />
              <button className="bg-green-500 px-2 md:px-4 rounded-r text-xs md:text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-4 md:mt-8 pt-2 md:pt-4 text-gray-500 text-xs md:text-sm flex flex-col md:flex-row justify-between">
          <p>© 2024 Sports Pulse. All rights reserved.</p>
          <div className="flex gap-2 md:gap-4 mt-2 md:mt-0">
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;