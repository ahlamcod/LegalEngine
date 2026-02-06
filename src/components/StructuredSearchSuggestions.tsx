import { SearchResult } from "../data/laws-structured";
import { FileText, BookOpen, Layers, FileCheck, Scale } from "lucide-react";

interface StructuredSearchSuggestionsProps {
  suggestions: SearchResult[];
  onSelect: (result: SearchResult) => void;
  isVisible: boolean;
  selectedIndex: number;
}

export function StructuredSearchSuggestions({ 
  suggestions, 
  onSelect, 
  isVisible,
  selectedIndex 
}: StructuredSearchSuggestionsProps) {
  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  const getIcon = (matchType: string) => {
    switch (matchType) {
      case "law":
        return <Scale className="size-5 text-[#0f6b7e]" />;
      case "title":
        return <BookOpen className="size-5 text-[#0f6b7e]" />;
      case "chapter":
        return <Layers className="size-5 text-[#0f6b7e]" />;
      case "section":
        return <FileCheck className="size-5 text-[#0f6b7e]" />;
      case "article":
        return <FileText className="size-5 text-[#0f6b7e]" />;
      default:
        return <FileText className="size-5 text-[#0f6b7e]" />;
    }
  };

  const getMatchTypeLabel = (matchType: string) => {
    switch (matchType) {
      case "law":
        return "Law";
      case "title":
        return "Title";
      case "chapter":
        return "Chapter";
      case "section":
        return "Section";
      case "article":
        return "Article";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-[#dfdace] overflow-hidden max-h-[70vh] overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0f6b7e] to-[#15879c] px-4 sm:px-6 py-3 sm:py-4">
        <p className="text-white font-semibold text-base sm:text-lg">
          Search Results ({suggestions.length})
        </p>
      </div>

      {/* Results List */}
      <div className="divide-y divide-[#f0ebe0]">
        {suggestions.map((result, index) => (
          <button
            key={`${result.law.id}-${result.matchType}-${index}`}
            onClick={() => onSelect(result)}
            className={`w-full text-left p-4 sm:p-6 hover:bg-[#fcf5e7] transition-colors ${
              selectedIndex === index ? 'bg-[#fcf5e7]' : ''
            }`}
          >
            {/* Law Info */}
            <div className="flex items-start gap-3 sm:gap-4 mb-3">
              <div className="flex-shrink-0 mt-1">
                {getIcon(result.matchType)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#0f6b7e] text-white px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-semibold">
                    {result.law.number}
                  </span>
                  <span className="bg-[#ffc95e] text-gray-800 px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-medium">
                    {getMatchTypeLabel(result.matchType)}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-1 line-clamp-2">
                  {result.law.title}
                </h3>
              </div>
            </div>

            {/* Match Context */}
            <div className="ml-9 sm:ml-12">
              <p className="text-sm sm:text-base text-gray-700 font-medium mb-2">
                {result.context}
              </p>

              {/* Article Content Preview */}
              {result.matchedItem.article && (
                <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 mt-2 pl-3 border-l-2 border-[#ffc95e]">
                  {result.matchedItem.article.content}
                </p>
              )}
            </div>

            {/* Breadcrumb Path */}
            <div className="ml-9 sm:ml-12 mt-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-500">
              {result.matchedItem.title && (
                <>
                  <span>{result.matchedItem.title.number}</span>
                  <span>›</span>
                </>
              )}
              {result.matchedItem.chapter && (
                <>
                  <span className="truncate max-w-[150px]">
                    {result.matchedItem.chapter.number || result.matchedItem.chapter.title}
                  </span>
                  <span>›</span>
                </>
              )}
              {result.matchedItem.section && (
                <>
                  <span className="truncate max-w-[150px]">
                    {result.matchedItem.section.number || result.matchedItem.section.title}
                  </span>
                  <span>›</span>
                </>
              )}
              {result.matchedItem.article && (
                <span className="font-medium text-[#0f6b7e]">
                  {result.matchedItem.article.number}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}