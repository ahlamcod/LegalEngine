import { X, Scale, BookOpen, Layers, FileCheck, FileText, ChevronRight } from "lucide-react";
import { SearchResult } from "../data/laws-structured";
import { EnrichedArticleDisplay } from "./EnrichedArticleDisplay";
import { useState, useEffect } from "react";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface FocusedItemModalProps {
  result: SearchResult | null;
  onClose: () => void;
  onViewFullLaw?: (result: SearchResult) => void;
}

export function FocusedItemModal({ result, onClose, onViewFullLaw }: FocusedItemModalProps) {
  const [enrichedData, setEnrichedData] = useState<any>(null);
  const [loadingEnriched, setLoadingEnriched] = useState(false);

  useEffect(() => {
    // Load enriched data for articles
    if (result && result.matchType === "article" && result.matchedItem.article) {
      const articleNumber = result.matchedItem.article.number;
      loadEnrichedData(articleNumber);
    }
  }, [result]);

  const loadEnrichedData = async (articleNumber: string) => {
    setLoadingEnriched(true);
    try {
      // Extract article ID from article number (e.g., "Article 7" -> "article-7")
      const articleId = articleNumber.toLowerCase().replace(/\s+/g, '-');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-07d2a674/articles/${articleId}/enriched`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setEnrichedData(data.enriched);
        }
      }
    } catch (error) {
      console.error('Error loading enriched data:', error);
    } finally {
      setLoadingEnriched(false);
    }
  };

  if (!result) {
    return null;
  }

  const law = result.law;
  const { matchedItem, matchType } = result;

  const getIcon = () => {
    switch (matchType) {
      case "law":
        return <Scale className="size-8 text-[#0f6b7e]" />;
      case "title":
        return <BookOpen className="size-8 text-[#0f6b7e]" />;
      case "chapter":
        return <Layers className="size-8 text-[#0f6b7e]" />;
      case "section":
        return <FileCheck className="size-8 text-[#0f6b7e]" />;
      case "article":
        return <FileText className="size-8 text-[#0f6b7e]" />;
      default:
        return <FileText className="size-8 text-[#0f6b7e]" />;
    }
  };

  const getTitle = () => {
    switch (matchType) {
      case "law":
        return law.title;
      case "title":
        return matchedItem.title ? `${matchedItem.title.number}: ${matchedItem.title.title}` : "";
      case "chapter":
        return matchedItem.chapter ? 
          `${matchedItem.chapter.number || ''} ${matchedItem.chapter.title}` : "";
      case "section":
        return matchedItem.section ? 
          `${matchedItem.section.number || ''} ${matchedItem.section.title}` : "";
      case "article":
        return matchedItem.article?.number || "";
      default:
        return "";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl min-h-screen sm:min-h-0 sm:max-h-[90vh] sm:rounded-2xl shadow-2xl flex flex-col sm:my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f6b7e] to-[#15879c] px-4 sm:px-8 py-4 sm:py-6 flex items-start gap-4 sticky top-0 z-10 sm:rounded-t-2xl">
          <div className="flex-shrink-0 mt-1">
            {getIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-white text-[#0f6b7e] px-3 py-1 rounded-full text-sm font-bold">
                {law.number}
              </span>
              <span className="text-white/80 text-sm">{law.enacted}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 break-words">
              {getTitle()}
            </h2>
            
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1.5 text-sm text-white/90 mt-3">
              <span className="hover:text-white cursor-pointer">{law.title}</span>
              {matchedItem.title && (
                <>
                  <ChevronRight className="size-4 opacity-60" />
                  <span className="hover:text-white cursor-pointer">{matchedItem.title.number}</span>
                </>
              )}
              {matchedItem.chapter && (
                <>
                  <ChevronRight className="size-4 opacity-60" />
                  <span className="hover:text-white cursor-pointer truncate max-w-[200px]">
                    {matchedItem.chapter.number || matchedItem.chapter.title}
                  </span>
                </>
              )}
              {matchedItem.section && (
                <>
                  <ChevronRight className="size-4 opacity-60" />
                  <span className="hover:text-white cursor-pointer truncate max-w-[200px]">
                    {matchedItem.section.number || matchedItem.section.title}
                  </span>
                </>
              )}
              {matchedItem.article && matchType === "article" && (
                <>
                  <ChevronRight className="size-4 opacity-60" />
                  <span className="font-semibold">{matchedItem.article.number}</span>
                </>
              )}
            </div>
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
          {/* Article View */}
          {matchType === "article" && matchedItem.article && (
            <div className="space-y-6">
              {/* Article Header */}
              <div className="bg-gradient-to-r from-[#fcf5e7] to-[#f8f4ea] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0f6b7e] mb-2">
                  {matchedItem.article.number}
                </h3>
                {matchedItem.article.title && (
                  <p className="text-lg sm:text-xl text-gray-800 font-semibold">
                    {matchedItem.article.title}
                  </p>
                )}
              </div>

              {/* Legal Text */}
              <div className="bg-white border-2 border-[#e7decd] rounded-xl p-6">
                <h4 className="text-lg font-semibold text-[#0f6b7e] mb-4 flex items-center gap-2">
                  <FileText className="size-5" />
                  Legal Text
                </h4>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-800 whitespace-pre-line leading-relaxed">
                    {matchedItem.article.content}
                  </p>
                </div>
              </div>

              {/* Context Information */}
              <div className="bg-[#fcf5e7] rounded-xl p-6 border border-[#e7decd]">
                <h4 className="text-lg font-semibold text-[#0f6b7e] mb-4">
                  About This Article
                </h4>
                <div className="space-y-3 text-gray-700">
                  <p><span className="font-semibold">Part of:</span> {law.title}</p>
                  {matchedItem.title && (
                    <p><span className="font-semibold">Title:</span> {matchedItem.title.number} - {matchedItem.title.title}</p>
                  )}
                  {matchedItem.chapter && (
                    <p><span className="font-semibold">Chapter:</span> {matchedItem.chapter.number || ''} {matchedItem.chapter.title}</p>
                  )}
                  {matchedItem.section && (
                    <p><span className="font-semibold">Section:</span> {matchedItem.section.number || ''} {matchedItem.section.title}</p>
                  )}
                </div>
              </div>

              {/* Enriched Data */}
              {enrichedData && (
                <EnrichedArticleDisplay
                  articleNumber={matchedItem.article.number}
                  legalText={enrichedData.legalText}
                  explanation={enrichedData.explanation}
                  gdprMapping={enrichedData.gdprMapping}
                  controlType={enrichedData.controlType}
                  cybercrimeRisk={enrichedData.cybercrimeRisk}
                  page={enrichedData.page}
                />
              )}
              
              {loadingEnriched && (
                <div className="bg-[#fcf5e7] rounded-xl p-6 border border-[#e7decd] flex items-center justify-center">
                  <div className="animate-spin size-8 border-4 border-[#0f6b7e] border-t-transparent rounded-full"></div>
                  <span className="ml-3 text-gray-600">Loading enriched data...</span>
                </div>
              )}
            </div>
          )}

          {/* Section View */}
          {matchType === "section" && matchedItem.section && (
            <div className="space-y-6">
              {/* Section Header */}
              <div className="bg-gradient-to-r from-[#fcf5e7] to-[#f8f4ea] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0f6b7e] mb-2">
                  {matchedItem.section.number}
                </h3>
                <p className="text-lg sm:text-xl text-gray-800 font-semibold">
                  {matchedItem.section.title}
                </p>
              </div>

              {/* Articles in Section */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-[#0f6b7e]">
                  Articles in this Section
                </h4>
                {matchedItem.section.articles.map((article, idx) => (
                  <div key={idx} className="bg-white border-2 border-[#e7decd] rounded-xl p-5 hover:border-[#ffc95e] transition-colors">
                    <div className="flex items-start gap-4">
                      <FileText className="size-5 text-[#0f6b7e] flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h5 className="font-bold text-[#0f6b7e] mb-2">
                          {article.number}
                          {article.title && <span className="text-gray-700 ml-2 font-semibold">{article.title}</span>}
                        </h5>
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed text-sm sm:text-base">
                          {article.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chapter View */}
          {matchType === "chapter" && matchedItem.chapter && (
            <div className="space-y-6">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-[#fcf5e7] to-[#f8f4ea] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                {matchedItem.chapter.number && (
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0f6b7e] mb-2">
                    {matchedItem.chapter.number}
                  </h3>
                )}
                <p className="text-lg sm:text-xl text-gray-800 font-semibold">
                  {matchedItem.chapter.title}
                </p>
              </div>

              {/* Sections in Chapter */}
              {matchedItem.chapter.sections && matchedItem.chapter.sections.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#0f6b7e]">
                    Sections in this Chapter
                  </h4>
                  {matchedItem.chapter.sections.map((section, idx) => (
                    <div key={idx} className="bg-[#fcf5e7] border border-[#e7decd] rounded-xl p-5">
                      <div className="flex items-start gap-3 mb-4">
                        <FileCheck className="size-5 text-[#0f6b7e] flex-shrink-0 mt-1" />
                        <div>
                          {section.number && (
                            <div className="font-semibold text-[#0f6b7e] mb-1">{section.number}</div>
                          )}
                          <div className="font-semibold text-gray-800">{section.title}</div>
                        </div>
                      </div>
                      <div className="space-y-3 ml-8">
                        {section.articles.map((article, aIdx) => (
                          <div key={aIdx} className="bg-white rounded-lg p-4 border border-[#e7decd]">
                            <div className="font-bold text-[#0f6b7e] text-sm mb-2">
                              {article.number}
                              {article.title && <span className="text-gray-700 ml-2">{article.title}</span>}
                            </div>
                            <p className="text-gray-700 text-sm whitespace-pre-line leading-relaxed line-clamp-3">
                              {article.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Articles in Chapter */}
              {matchedItem.chapter.articles && matchedItem.chapter.articles.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#0f6b7e]">
                    Articles in this Chapter
                  </h4>
                  {matchedItem.chapter.articles.map((article, idx) => (
                    <div key={idx} className="bg-white border-2 border-[#e7decd] rounded-xl p-5 hover:border-[#ffc95e] transition-colors">
                      <div className="flex items-start gap-4">
                        <FileText className="size-5 text-[#0f6b7e] flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h5 className="font-bold text-[#0f6b7e] mb-2">
                            {article.number}
                            {article.title && <span className="text-gray-700 ml-2 font-semibold">{article.title}</span>}
                          </h5>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed text-sm sm:text-base">
                            {article.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Title View */}
          {matchType === "title" && matchedItem.title && (
            <div className="space-y-6">
              {/* Title Header */}
              <div className="bg-gradient-to-r from-[#fcf5e7] to-[#f8f4ea] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0f6b7e] mb-2">
                  {matchedItem.title.number}
                </h3>
                <p className="text-lg sm:text-xl text-gray-800 font-semibold">
                  {matchedItem.title.title}
                </p>
              </div>

              {/* Chapters Overview */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-[#0f6b7e]">
                  Chapters in this Title
                </h4>
                {matchedItem.title.chapters.map((chapter, idx) => (
                  <div key={idx} className="bg-white border-2 border-[#e7decd] rounded-xl p-5 hover:border-[#ffc95e] transition-colors">
                    <div className="flex items-start gap-3">
                      <Layers className="size-5 text-[#0f6b7e] flex-shrink-0 mt-1" />
                      <div>
                        {chapter.number && (
                          <div className="font-semibold text-[#0f6b7e] mb-1">{chapter.number}</div>
                        )}
                        <div className="font-semibold text-gray-800 text-base">{chapter.title}</div>
                        <div className="text-sm text-gray-600 mt-2">
                          {chapter.sections ? `${chapter.sections.length} sections` : 
                           chapter.articles ? `${chapter.articles.length} articles` : ''}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Law View */}
          {matchType === "law" && (
            <div className="space-y-6">
              {/* Law Summary */}
              <div className="bg-gradient-to-r from-[#fcf5e7] to-[#f8f4ea] p-6 rounded-xl border-l-4 border-[#ffc95e]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0f6b7e] mb-4">Summary</h3>
                <ul className="space-y-2">
                  {law.summary.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-[#ffc95e] text-lg flex-shrink-0">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Titles Overview */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-[#0f6b7e]">
                  Structure ({law.titles.length} Titles)
                </h4>
                {law.titles.map((title, idx) => (
                  <div key={idx} className="bg-white border-2 border-[#e7decd] rounded-xl p-5 hover:border-[#ffc95e] transition-colors">
                    <div className="flex items-start gap-3">
                      <BookOpen className="size-5 text-[#0f6b7e] flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold text-[#0f6b7e] mb-1">{title.number}</div>
                        <div className="font-semibold text-gray-800 text-base">{title.title}</div>
                        <div className="text-sm text-gray-600 mt-2">
                          {title.chapters.length} chapters
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#e7decd] px-4 sm:px-8 py-4 bg-[#fcf5e7] sm:rounded-b-2xl flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
          {onViewFullLaw && (
            <button
              onClick={() => onViewFullLaw(result)}
              className="px-6 py-2.5 bg-white border-2 border-[#0f6b7e] text-[#0f6b7e] rounded-full hover:bg-[#0f6b7e] hover:text-white transition-colors font-medium"
            >
              View Full Law
            </button>
          )}
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0f6b7e] text-white rounded-full hover:bg-[#0d5a6a] transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}