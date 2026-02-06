import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { structuredLaws } from "../data/laws-structured";

interface LawDropdownProps {
  selectedLaw: string;
  onSelect: (law: string) => void;
}

export function LawDropdown({ selectedLaw, onSelect }: LawDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full sm:w-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-[#fcf5e7] border border-[#e0dace] rounded-full hover:bg-[#f5ede0] transition-colors w-full sm:w-auto"
      >
        <span className="text-sm sm:text-base font-medium text-gray-800 whitespace-nowrap truncate">
          {selectedLaw}
        </span>
        <ChevronDown 
          className={`size-4 sm:size-5 text-gray-600 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 sm:right-auto sm:w-48 bg-white border border-[#e0dace] rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto">
          {structuredLaws.map((law) => (
            <button
              key={law.id}
              onClick={() => {
                onSelect(law.number);
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-3 hover:bg-[#fcf5e7] transition-colors text-sm sm:text-base border-b border-[#f0ebe0] last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
            >
              {law.number}
            </button>
          ))}
          <button
            onClick={() => {
              onSelect("All Laws");
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-3 hover:bg-[#fcf5e7] transition-colors text-sm sm:text-base font-semibold text-[#0f6b7e] last:rounded-b-xl"
          >
            All Laws
          </button>
        </div>
      )}
    </div>
  );
}