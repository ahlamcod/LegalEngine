import { Law } from "../data/laws";
import { X, Calendar, FileText, Shield, ChevronLeft } from "lucide-react";

interface LawDetailsProps {
  law: Law | null;
  onClose: () => void;
}

export function LawDetails({ law, onClose }: LawDetailsProps) {
  if (!law) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f6b7e] to-[#15879c] p-6 sm:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="size-5 sm:size-6" />
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4 pr-12">
            <div className="bg-white/20 px-4 py-2 rounded-full self-start">
              <span className="text-base sm:text-lg font-bold">{law.number}</span>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{law.title}</h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-white/90">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4" />
                  <span>Enacted: {law.enacted}</span>
                </div>
                <span className="hidden sm:inline">•</span>
                <div className="flex items-center gap-2">
                  <Shield className="size-4" />
                  <span>{law.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0f6b7e] mb-4 flex items-center gap-2">
              <FileText className="size-5 sm:size-6" />
              Overview
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed bg-[#fcf5e7] p-4 sm:p-6 rounded-xl">
              {law.description}
            </p>
          </div>

          {/* Key Provisions */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0f6b7e] mb-4">Key Provisions</h2>
            <div className="space-y-3">
              {law.keyProvisions.map((provision, index) => (
                <div
                  key={index}
                  className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-[#e0dace] rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 size-7 sm:size-8 bg-[#fece6f] rounded-full flex items-center justify-center font-bold text-[#0f6b7e] text-sm sm:text-base">
                    {index + 1}
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed flex-1">{provision}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Full Text */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0f6b7e] mb-4">Full Text</h2>
            <div className="bg-[#f8f4ec] p-4 sm:p-6 rounded-xl border-l-4 border-[#0f6b7e]">
              <pre className="whitespace-pre-wrap font-['Inter'] text-sm sm:text-base text-gray-800 leading-relaxed">
                {law.fullText}
              </pre>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-[#e0dace]">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-6 py-3 bg-[#0f6b7e] text-white rounded-full hover:bg-[#0d5a6a] transition-colors w-full sm:w-auto justify-center"
            >
              <ChevronLeft className="size-5" />
              Back to Search
            </button>
            <p className="text-xs sm:text-sm text-gray-500 text-center">
              Legal information provided for educational purposes only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}