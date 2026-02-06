import { Law } from "../data/laws";
import { useEffect, useRef } from "react";

interface SearchSuggestionsProps {
  suggestions: Law[];
  onSelect: (law: Law) => void;
  isVisible: boolean;
  selectedIndex: number;
}

export function SearchSuggestions({ suggestions, onSelect, isVisible, selectedIndex }: SearchSuggestionsProps) {
  const suggestionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (selectedIndex >= 0 && suggestionRefs.current[selectedIndex]) {
      suggestionRefs.current[selectedIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedIndex]);

  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl border border-[#dfdace] max-h-[500px] overflow-y-auto">
      {suggestions.map((law, index) => (
        <div
          key={law.id}
          ref={(el) => (suggestionRefs.current[index] = el)}
          onClick={() => onSelect(law)}
          className={`p-4 sm:p-6 border-b border-[#f0ebe0] hover:bg-[#fcf5e7] cursor-pointer transition-colors first:rounded-t-2xl last:rounded-b-2xl last:border-b-0 ${
            selectedIndex === index ? "bg-[#fcf5e7]" : ""
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="bg-[#0f6b7e] text-white px-3 py-1 rounded-full text-sm font-medium">
                {law.number}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-[#0f6b7e]">{law.title}</h3>
            </div>
            <span className="text-sm text-[#7c7b7b] bg-[#f5ede0] px-3 py-1 rounded-full self-start">
              {law.category}
            </span>
          </div>
          <p className="text-[#7c7b7b] text-sm sm:text-base leading-relaxed line-clamp-2">
            {law.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#0f6b7e]">
            <span>Enacted: {law.enacted}</span>
            <span className="text-[#dfdace]">•</span>
            <span>{law.keyProvisions.length} key provisions</span>
          </div>
        </div>
      ))}
    </div>
  );
}