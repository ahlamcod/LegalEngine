import { X, ChevronDown, ChevronRight } from "lucide-react";
import { SearchResult } from "../data/laws-structured";
import { useState } from "react";

interface StructuredLawDetailsProps {
  result: SearchResult | null;
  onClose: () => void;
}

export function StructuredLawDetails({ result, onClose }: StructuredLawDetailsProps) {
  const [expandedTitles, setExpandedTitles] = useState<Set<string>>(new Set());
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  if (!result) {
    return null;
  }

  const law = result.law;

  // Auto-expand to show the matched item
  const getExpandedState = () => {
    const expanded = {
      titles: new Set<string>(),
      chapters: new Set<string>(),
      sections: new Set<string>()
    };

    if (result.matchedItem.title) {
      expanded.titles.add(result.matchedItem.title.number);
    }
    if (result.matchedItem.chapter) {
      const chapterKey = `${result.matchedItem.title?.number}-${result.matchedItem.chapter.title}`;
      expanded.chapters.add(chapterKey);
    }
    if (result.matchedItem.section) {
      const sectionKey = `${result.matchedItem.title?.number}-${result.matchedItem.chapter?.title}-${result.matchedItem.section.title}`;
      expanded.sections.add(sectionKey);
    }

    return expanded;
  };

  const defaultExpanded = getExpandedState();

  const toggleTitle = (titleNum: string) => {
    const newExpanded = new Set(expandedTitles);
    if (newExpanded.has(titleNum)) {
      newExpanded.delete(titleNum);
    } else {
      newExpanded.add(titleNum);
    }
    setExpandedTitles(newExpanded);
  };

  const toggleChapter = (key: string) => {
    const newExpanded = new Set(expandedChapters);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedChapters(newExpanded);
  };

  const toggleSection = (key: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedSections(newExpanded);
  };

  const isTitleExpanded = (titleNum: string) => {
    return expandedTitles.has(titleNum) || defaultExpanded.titles.has(titleNum);
  };

  const isChapterExpanded = (key: string) => {
    return expandedChapters.has(key) || defaultExpanded.chapters.has(key);
  };

  const isSectionExpanded = (key: string) => {
    return expandedSections.has(key) || defaultExpanded.sections.has(key);
  };

  const isHighlighted = (type: string, item: any) => {
    if (type === "title" && result.matchedItem.title?.number === item.number) return true;
    if (type === "chapter" && result.matchedItem.chapter?.title === item.title) return true;
    if (type === "section" && result.matchedItem.section?.title === item.title) return true;
    if (type === "article" && result.matchedItem.article?.number === item.number) return true;
    return false;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl min-h-screen sm:min-h-0 sm:max-h-[90vh] sm:rounded-2xl shadow-2xl flex flex-col sm:my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f6b7e] to-[#15879c] px-4 sm:px-8 py-4 sm:py-6 flex items-start justify-between gap-4 sticky top-0 z-10 sm:rounded-t-2xl">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-white text-[#0f6b7e] px-3 py-1 rounded-full text-sm font-bold">
                {law.number}
              </span>
              <span className="text-white/80 text-sm">{law.enacted}</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 break-words">
              {law.title}
            </h2>
            <p className="text-white/90 text-sm sm:text-base">{law.description}</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            aria-label="Close"
          >
            <X className="size-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
          {/* Summary */}
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0f6b7e] mb-4">Summary</h3>
            <ul className="space-y-2">
              {law.summary.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#ffc95e] text-lg flex-shrink-0">•</span>
                  <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Titles, Chapters, Sections, Articles */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0f6b7e] mb-4">Full Legal Text</h3>
            
            {law.titles.map((title) => {
              const titleExpanded = isTitleExpanded(title.number);
              const titleHighlighted = isHighlighted("title", title);

              return (
                <div 
                  key={title.number} 
                  className={`border rounded-xl overflow-hidden ${
                    titleHighlighted ? 'border-[#ffc95e] bg-[#fffbf0]' : 'border-[#dfdace]'
                  }`}
                >
                  {/* Title Header */}
                  <button
                    onClick={() => toggleTitle(title.number)}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 bg-gradient-to-r from-[#f8f4ea] to-[#fcf5e7] hover:from-[#f5ede0] hover:to-[#f8f4ea] transition-colors"
                  >
                    <div className="flex-1 text-left">
                      <div className="font-bold text-[#0f6b7e] text-base sm:text-lg mb-1">
                        {title.number}
                      </div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">
                        {title.title}
                      </div>
                    </div>
                    {titleExpanded ? (
                      <ChevronDown className="size-5 sm:size-6 text-[#0f6b7e] flex-shrink-0" />
                    ) : (
                      <ChevronRight className="size-5 sm:size-6 text-[#0f6b7e] flex-shrink-0" />
                    )}
                  </button>

                  {/* Chapters */}
                  {titleExpanded && (
                    <div className="p-3 sm:p-4 space-y-3">
                      {title.chapters.map((chapter, chapterIdx) => {
                        const chapterKey = `${title.number}-${chapter.title}`;
                        const chapterExpanded = isChapterExpanded(chapterKey);
                        const chapterHighlighted = isHighlighted("chapter", chapter);

                        return (
                          <div 
                            key={chapterIdx}
                            className={`border rounded-lg overflow-hidden ${
                              chapterHighlighted ? 'border-[#ffc95e] bg-[#fffbf0]' : 'border-[#e7decd]'
                            }`}
                          >
                            {/* Chapter Header */}
                            <button
                              onClick={() => toggleChapter(chapterKey)}
                              className="w-full flex items-center justify-between gap-3 p-3 sm:p-4 bg-[#fcf5e7] hover:bg-[#f8f4ea] transition-colors"
                            >
                              <div className="flex-1 text-left">
                                {chapter.number && (
                                  <div className="font-semibold text-[#0f6b7e] text-sm sm:text-base mb-1">
                                    {chapter.number}
                                  </div>
                                )}
                                <div className="font-medium text-gray-800 text-sm sm:text-base">
                                  {chapter.title}
                                </div>
                              </div>
                              {chapterExpanded ? (
                                <ChevronDown className="size-4 sm:size-5 text-[#0f6b7e] flex-shrink-0" />
                              ) : (
                                <ChevronRight className="size-4 sm:size-5 text-[#0f6b7e] flex-shrink-0" />
                              )}
                            </button>

                            {/* Sections or Articles */}
                            {chapterExpanded && (
                              <div className="p-3 sm:p-4 space-y-3 bg-white">
                                {/* If chapter has sections */}
                                {chapter.sections && chapter.sections.map((section, sectionIdx) => {
                                  const sectionKey = `${title.number}-${chapter.title}-${section.title}`;
                                  const sectionExpanded = isSectionExpanded(sectionKey);
                                  const sectionHighlighted = isHighlighted("section", section);

                                  return (
                                    <div 
                                      key={sectionIdx}
                                      className={`border rounded-lg overflow-hidden ${
                                        sectionHighlighted ? 'border-[#ffc95e] bg-[#fffbf0]' : 'border-[#f0ebe0]'
                                      }`}
                                    >
                                      {/* Section Header */}
                                      <button
                                        onClick={() => toggleSection(sectionKey)}
                                        className="w-full flex items-center justify-between gap-3 p-3 bg-[#fcf5e7] hover:bg-[#f8f4ea] transition-colors"
                                      >
                                        <div className="flex-1 text-left">
                                          {section.number && (
                                            <div className="font-medium text-[#0f6b7e] text-sm mb-1">
                                              {section.number}
                                            </div>
                                          )}
                                          <div className="font-medium text-gray-800 text-sm">
                                            {section.title}
                                          </div>
                                        </div>
                                        {sectionExpanded ? (
                                          <ChevronDown className="size-4 text-[#0f6b7e] flex-shrink-0" />
                                        ) : (
                                          <ChevronRight className="size-4 text-[#0f6b7e] flex-shrink-0" />
                                        )}
                                      </button>

                                      {/* Section Articles */}
                                      {sectionExpanded && (
                                        <div className="p-3 space-y-3 bg-white">
                                          {section.articles.map((article, articleIdx) => {
                                            const articleHighlighted = isHighlighted("article", article);
                                            return (
                                              <div 
                                                key={articleIdx}
                                                className={`p-3 rounded-lg ${
                                                  articleHighlighted 
                                                    ? 'bg-[#fffbf0] border-2 border-[#ffc95e]' 
                                                    : 'bg-gray-50'
                                                }`}
                                              >
                                                <div className="font-bold text-[#0f6b7e] text-sm mb-2">
                                                  {article.number}
                                                  {article.title && (
                                                    <span className="text-gray-700 ml-2">
                                                      {article.title}
                                                    </span>
                                                  )}
                                                </div>
                                                <div className="text-gray-700 text-sm whitespace-pre-line leading-relaxed">
                                                  {article.content}
                                                </div>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}

                                {/* If chapter has direct articles */}
                                {chapter.articles && chapter.articles.map((article, articleIdx) => {
                                  const articleHighlighted = isHighlighted("article", article);
                                  return (
                                    <div 
                                      key={articleIdx}
                                      className={`p-4 rounded-lg ${
                                        articleHighlighted 
                                          ? 'bg-[#fffbf0] border-2 border-[#ffc95e]' 
                                          : 'bg-gray-50'
                                      }`}
                                    >
                                      <div className="font-bold text-[#0f6b7e] text-sm sm:text-base mb-2">
                                        {article.number}
                                        {article.title && (
                                          <span className="text-gray-700 ml-2">
                                            {article.title}
                                          </span>
                                        )}
                                      </div>
                                      <div className="text-gray-700 text-sm sm:text-base whitespace-pre-line leading-relaxed">
                                        {article.content}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#e7decd] px-4 sm:px-8 py-4 bg-[#fcf5e7] sm:rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#0f6b7e] text-white rounded-full hover:bg-[#0d5a6a] transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
