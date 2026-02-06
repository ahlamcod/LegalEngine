import { Shield, Globe, AlertTriangle, FileCheck, FileText, Lightbulb } from "lucide-react";

interface EnrichedArticleDisplayProps {
  articleNumber: string;
  legalText?: string;
  explanation?: string;
  gdprMapping?: {
    chapter: string;
    article: string;
    content: string;
  };
  controlType?: string;
  cybercrimeRisk?: string;
  page?: string;
}

export function EnrichedArticleDisplay({
  articleNumber,
  legalText,
  explanation,
  gdprMapping,
  controlType,
  cybercrimeRisk,
  page
}: EnrichedArticleDisplayProps) {
  if (!gdprMapping && !controlType && !cybercrimeRisk && !legalText && !explanation) {
    return null;
  }

  return (
    <div className="space-y-4 mt-6">
      {/* Full Legal Text */}
      {legalText && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="size-6 text-amber-700" />
            <h4 className="text-lg font-semibold text-amber-900">
              Full Legal Text (Official)
            </h4>
          </div>
          <div className="bg-white rounded-lg p-5 border border-amber-100">
            <p className="text-gray-800 leading-relaxed whitespace-pre-line text-sm">
              {legalText}
            </p>
          </div>
        </div>
      )}

      {/* Simple Explanation */}
      {explanation && (
        <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="size-6 text-purple-600" />
            <h4 className="text-lg font-semibold text-purple-900">
              Simple Explanation
            </h4>
          </div>
          <div className="bg-white rounded-lg p-5 border border-purple-100">
            <p className="text-gray-700 leading-relaxed">
              {explanation}
            </p>
          </div>
        </div>
      )}

      {/* GDPR Mapping */}
      {gdprMapping && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="size-6 text-blue-600" />
            <h4 className="text-lg font-semibold text-blue-900">
              GDPR Mapping
            </h4>
          </div>
          <div className="space-y-3 text-gray-700">
            <div>
              <span className="font-semibold text-blue-700">Chapter:</span> {gdprMapping.chapter}
            </div>
            <div>
              <span className="font-semibold text-blue-700">Article:</span> {gdprMapping.article}
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-100 mt-3">
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {gdprMapping.content}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Control Type */}
      {controlType && (
        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <FileCheck className="size-6 text-green-600" />
            <h4 className="text-lg font-semibold text-green-900">
              Control Type
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {controlType.split(',').map((type, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-300"
              >
                {type.trim()}
              </span>
            ))}
          </div>
          <div className="mt-4 bg-white rounded-lg p-4 border border-green-100 text-sm text-gray-600">
            <p className="font-semibold text-green-700 mb-2">What this means:</p>
            <ul className="space-y-1 ml-4 list-disc">
              {controlType.includes('Procedural') && (
                <li><strong>Procedural:</strong> Requires specific processes, workflows, or administrative steps to be followed.</li>
              )}
              {controlType.includes('Technical') && (
                <li><strong>Technical:</strong> Requires technical security measures, encryption, access controls, or IT safeguards.</li>
              )}
              {controlType.includes('Organizational') && (
                <li><strong>Organizational:</strong> Requires organizational policies, staff training, role assignments, or governance structures.</li>
              )}
              {controlType.includes('Contractual') && (
                <li><strong>Contractual:</strong> Requires written agreements, contracts, or formal commitments between parties.</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Cybercrime Risk Scenario */}
      {cybercrimeRisk && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="size-6 text-red-600" />
            <h4 className="text-lg font-semibold text-red-900">
              Cybercrime Risk Scenario
            </h4>
          </div>
          <div className="bg-white rounded-lg p-5 border border-red-100">
            <div className="prose prose-sm max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {cybercrimeRisk}
              </p>
            </div>
          </div>
          <div className="mt-4 bg-red-100 rounded-lg p-4 border border-red-200">
            <p className="text-sm text-red-800">
              <strong>⚠️ Important:</strong> This scenario illustrates potential risks when this article's 
              requirements are not properly followed. Organizations must implement appropriate 
              safeguards to prevent such incidents.
            </p>
          </div>
        </div>
      )}

      {/* Page Reference */}
      {page && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-600">
          <span className="font-semibold">Official Text Reference:</span> Page {page}
        </div>
      )}

      {/* Compliance Badge */}
      <div className="bg-gradient-to-r from-[#0f6b7e] to-[#15879c] rounded-xl p-5 text-white">
        <div className="flex items-center gap-3 mb-3">
          <Shield className="size-6" />
          <h4 className="text-lg font-semibold">
            Compliance Importance
          </h4>
        </div>
        <p className="text-sm leading-relaxed">
          This article is part of Algeria's data protection framework aligned with international 
          standards. Organizations must ensure compliance to avoid{" "}
          <strong>administrative sanctions, criminal penalties, and reputational damage</strong>. 
          Proper implementation protects both individuals' rights and organizational interests.
        </p>
      </div>
    </div>
  );
}