import { useState } from "react";
import { SearchResult, structuredLaws } from "../data/laws-structured";
import { Search, Filter, Calendar, Shield, ChevronRight } from "lucide-react";

interface LawsPageProps {
  onSelectLaw: (result: SearchResult) => void;
}

export function LawsPage({ onSelectLaw }: LawsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  // Get unique categories
  const categories = ["All Categories", ...Array.from(new Set(structuredLaws.map(law => law.category)))];

  // Filter laws based on search and category
  const filteredLaws = structuredLaws.filter(law => {
    const matchesSearch = searchQuery.trim() === "" || 
      law.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      law.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      law.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All Categories" || 
      law.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLawClick = (law: typeof structuredLaws[0]) => {
    // Create a SearchResult for the entire law
    const result: SearchResult = {
      law,
      matchType: "law",
      matchedItem: {},
      context: law.description
    };
    onSelectLaw(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl font-['Libre_Caslon_Text',serif] font-semibold text-[#0f6b7e] mb-4">
          Algerian Data Protection Laws
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Browse our comprehensive collection of Algerian laws related to personal data protection, 
          cybersecurity, and digital rights.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search laws by title, number, or keyword..."
            className="w-full pl-12 pr-4 py-3 border border-[#dfdace] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0f6b7e] focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="pl-12 pr-8 py-3 border border-[#dfdace] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0f6b7e] focus:border-transparent appearance-none cursor-pointer min-w-[200px]"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing <span className="font-semibold text-[#0f6b7e]">{filteredLaws.length}</span> {filteredLaws.length === 1 ? 'law' : 'laws'}
        </p>
      </div>

      {/* Laws Grid */}
      {filteredLaws.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLaws.map((law) => (
            <div
              key={law.id}
              onClick={() => handleLawClick(law)}
              className="bg-white border border-[#dfdace] rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer group hover:border-[#0f6b7e]"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="bg-[#0f6b7e] text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                  {law.number}
                </span>
                <ChevronRight className="size-5 text-gray-400 group-hover:text-[#0f6b7e] group-hover:translate-x-1 transition-all" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#0f6b7e] transition-colors">
                {law.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {law.description}
              </p>

              {/* Meta Info */}
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="size-4" />
                  <span>{law.enacted}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="size-4 text-[#0f6b7e]" />
                  <span className="text-[#0f6b7e] font-medium">{law.category}</span>
                </div>
              </div>

              {/* Provisions Count */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-500">
                  {law.summary.length} Key Points • {law.titles.length} Titles
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center size-20 bg-gray-100 rounded-full mb-4">
            <Search className="size-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No laws found</h3>
          <p className="text-gray-600">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Info Banner */}
      <div className="mt-12 bg-gradient-to-r from-[#0f6b7e] to-[#15879c] rounded-2xl p-6 sm:p-8 text-white">
        <h3 className="text-2xl font-semibold mb-3">Need Help Understanding These Laws?</h3>
        <p className="text-white/90 mb-4 max-w-2xl">
          Our educational platform provides simplified explanations and key provisions for each law. 
          Click on any law card to view detailed information, including the full legal text.
        </p>
        <p className="text-sm text-white/80">
          This platform is for educational purposes only and should not be considered legal advice.
        </p>
      </div>
    </div>
  );
}