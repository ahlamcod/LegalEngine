import { useState } from "react";
import { Search } from "lucide-react";
import imgLogo from "figma:asset/2da50fa521988cdf50b66a9d0ac5fc808a02d5e3.png";
import imgJusticeStatue from "figma:asset/b5779541e46e89d331e99a0d8bdef15f69c09fed.png";
import imgUniversityLogo from "figma:asset/d621e5324c2d6fb407aee5788494cf90379134c2.png";
import { searchStructuredLaws, SearchResult, structuredLaws } from "./data/laws-structured";
import { StructuredSearchSuggestions } from "./components/StructuredSearchSuggestions";
import { StructuredLawDetails } from "./components/StructuredLawDetails";
import { FocusedItemModal } from "./components/FocusedItemModal";
import { LawDropdown } from "./components/LawDropdown";
import { LawsPage } from "./components/LawsPage";
import { DatabaseInitializer } from "./components/DatabaseInitializer";

type Page = "home" | "laws" | "about";

export default function App() {
  const [databaseReady, setDatabaseReady] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [viewFullLaw, setViewFullLaw] = useState(false);
  const [selectedLawFilter, setSelectedLawFilter] = useState("Law 18-07");
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Show database initializer first
  if (!databaseReady) {
    return <DatabaseInitializer onComplete={() => setDatabaseReady(true)} />;
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setSelectedIndex(-1);
    
    if (value.trim().length > 0) {
      const results = searchStructuredLaws(value);
      setSearchResults(results);
      setShowSuggestions(true);
    } else {
      setSearchResults([]);
      setShowSuggestions(false);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim().length > 0) {
      const results = searchStructuredLaws(searchQuery);
      setSearchResults(results);
      setShowSuggestions(true);
    }
  };

  const handleSelectResult = (result: SearchResult) => {
    setSelectedResult(result);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleCloseDetails = () => {
    setSelectedResult(null);
    setViewFullLaw(false);
  };

  const handleViewFullLaw = (result: SearchResult) => {
    setViewFullLaw(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || searchResults.length === 0) {
      if (e.key === "Enter") {
        handleSearch();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => 
          prev < searchResults.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
          handleSelectResult(searchResults[selectedIndex]);
        } else {
          handleSearch();
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-[#fcf5e7] to-[#e9ddc5]">
      {/* Header */}
      <header className="bg-[#fcf5e7] border-b-2 border-[#e7decd] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => setCurrentPage("home")}
              className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity"
            >
              <img src={imgLogo} alt="LegalEngine Logo" className="size-10 sm:size-12 lg:size-14 object-cover rounded-full" />
              <h1 className="font-['Libre_Caslon_Text',serif] font-semibold text-[#0f6b7e] text-xl sm:text-2xl lg:text-3xl">
                LegalEngine
              </h1>
            </button>

            {/* Navigation */}
            <nav className="flex items-center gap-4 sm:gap-6 lg:gap-8">
              <button 
                onClick={() => setCurrentPage("home")}
                className={`font-['Inter',sans-serif] text-base sm:text-lg lg:text-xl transition-colors relative group ${
                  currentPage === "home" ? "text-[#0f6b7e]" : "text-gray-800 hover:text-[#0f6b7e]"
                }`}
              >
                Home
                {currentPage === "home" && (
                  <span className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-[2px] sm:h-[3px] bg-[#ffc95e]"></span>
                )}
              </button>
              <button 
                onClick={() => setCurrentPage("laws")}
                className={`font-['Inter',sans-serif] text-base sm:text-lg lg:text-xl transition-colors relative group ${
                  currentPage === "laws" ? "text-[#0f6b7e]" : "text-gray-800 hover:text-[#0f6b7e]"
                }`}
              >
                Laws
                {currentPage === "laws" && (
                  <span className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-[2px] sm:h-[3px] bg-[#ffc95e]"></span>
                )}
              </button>
              <button 
                onClick={() => setCurrentPage("about")}
                className={`font-['Inter',sans-serif] text-base sm:text-lg lg:text-xl transition-colors relative group ${
                  currentPage === "about" ? "text-[#0f6b7e]" : "text-gray-800 hover:text-[#0f6b7e]"
                }`}
              >
                About
                {currentPage === "about" && (
                  <span className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-[2px] sm:h-[3px] bg-[#ffc95e]"></span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative">
        {currentPage === "home" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
            <div className="grid lg:grid-cols-[300px_1fr_300px] gap-8 items-start">
              {/* Left: Lady Justice Statue */}
              <div className="hidden lg:block">
                <img 
                  src={imgJusticeStatue} 
                  alt="Lady Justice" 
                  className="w-full h-auto object-contain max-h-[600px]"
                />
              </div>

              {/* Center: Main Search Area */}
              <div className="flex flex-col items-center">
                {/* Title */}
                <div className="text-center mb-8 sm:mb-12">
                  <h2 className="font-['Libre_Caslon_Text',serif] font-semibold text-[#0f6b7e] text-5xl sm:text-6xl lg:text-7xl mb-4">
                    LegalEngine
                  </h2>
                  <div className="w-48 sm:w-64 h-[3px] bg-[#ffc95e] mx-auto mb-6"></div>
                  <p className="font-['Inter',sans-serif] text-lg sm:text-xl text-gray-800 max-w-md mx-auto">
                    Search and understand Algerian Personal Data Protection
                  </p>
                </div>

                {/* Search Bar */}
                <div className="w-full max-w-3xl relative">
                  <div className="bg-white rounded-full shadow-lg border border-[#dfdace] p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {/* Search Icon and Input Row */}
                    <div className="flex items-center gap-3 flex-1">
                      <Search className="size-5 sm:size-6 text-gray-400 flex-shrink-0" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search laws..."
                        className="flex-1 outline-none text-base sm:text-lg bg-transparent placeholder:text-gray-400"
                      />
                    </div>

                    {/* Dropdown and Button Row */}
                    <div className="flex items-center gap-2 sm:gap-3">
                      {/* Law Dropdown */}
                      <div className="flex-1 sm:flex-none">
                        <LawDropdown 
                          selectedLaw={selectedLawFilter}
                          onSelect={setSelectedLawFilter}
                        />
                      </div>

                      {/* Search Button */}
                      <button
                        onClick={handleSearch}
                        className="bg-[#0f6b7e] text-white px-5 sm:px-8 py-2 sm:py-2.5 rounded-full hover:bg-[#0d5a6a] transition-colors font-medium text-base sm:text-lg whitespace-nowrap"
                      >
                        Search
                      </button>
                    </div>
                  </div>

                  {/* Search Suggestions */}
                  {showSuggestions && (
                    <div className="mt-4">
                      <StructuredSearchSuggestions 
                        suggestions={searchResults}
                        onSelect={handleSelectResult}
                        isVisible={showSuggestions}
                        selectedIndex={selectedIndex}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Right: University Logo */}
              <div className="hidden lg:flex items-end justify-center">
                <img 
                  src={imgUniversityLogo} 
                  alt="HIS University" 
                  className="w-48 h-48 object-contain opacity-90"
                />
              </div>
            </div>

            {/* Mobile Lady Justice */}
            <div className="lg:hidden flex justify-center px-4 pb-8 pt-12">
              <img 
                src={imgJusticeStatue} 
                alt="Lady Justice" 
                className="w-48 h-auto object-contain opacity-80"
              />
            </div>
          </div>
        )}

        {currentPage === "laws" && (
          <LawsPage onSelectLaw={handleSelectResult} />
        )}

        {currentPage === "about" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <h1 className="text-4xl sm:text-5xl font-['Libre_Caslon_Text',serif] font-semibold text-[#0f6b7e] mb-8">
              About LegalEngine
            </h1>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                LegalEngine is an educational platform developed as part of a cybercrime studies project at HIS University. 
                Our mission is to make Algerian data protection laws more accessible and understandable to students, 
                researchers, and the general public.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                This platform provides comprehensive information about Algerian laws related to personal data protection, 
                cybersecurity, electronic commerce, and digital rights. Each law entry includes simplified explanations, 
                key provisions, and the complete legal text.
              </p>
              <div className="bg-[#fcf5e7] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                <h3 className="text-xl font-semibold text-[#0f6b7e] mb-3">Disclaimer</h3>
                <p className="text-gray-700">
                  This platform is intended for educational purposes only and should not be considered legal advice. 
                  For official legal guidance, please consult with qualified legal professionals or refer to official 
                  government sources.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto">
        <div className="bg-[#fcf5e7] border-t border-[#e7decd] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* University Branding */}
              <div className="flex items-center gap-4">
                <img src={imgLogo} alt="HIS Logo" className="size-16 object-cover rounded-full" />
                <div>
                  <p className="font-['Libre_Caslon_Text',serif] text-[#0f6b7e] text-2xl font-semibold">
                    HISUniversity
                  </p>
                  <p className="text-[#79969c] text-sm">Cybercrime Student's Project</p>
                </div>
              </div>

              {/* Copyright */}
              <div className="text-center sm:text-right">
                <p className="text-[#79969c] text-sm">
                  LegalEngine educational platform of HIS university
                </p>
                <p className="text-[#79969c] text-sm">
                  © 2026 LegalEngine. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="h-3 bg-[#fece6f]"></div>
        <div className="h-6 bg-[#0f6b7e]"></div>
      </footer>

      {/* Law Details Modal - Show focused view by default, full law view if requested */}
      {!viewFullLaw ? (
        <FocusedItemModal 
          result={selectedResult}
          onClose={handleCloseDetails}
          onViewFullLaw={handleViewFullLaw}
        />
      ) : (
        <StructuredLawDetails 
          result={selectedResult}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}