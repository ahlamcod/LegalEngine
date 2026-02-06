import { useState, useEffect } from "react";
import { initializeDatabase } from "../utils/api";
import { Loader2, Database, CheckCircle, XCircle } from "lucide-react";

export function DatabaseInitializer({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<'idle' | 'initializing' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Auto-initialize on mount
    handleInitialize();
  }, []);

  const handleInitialize = async () => {
    setStatus('initializing');
    setError('');

    try {
      const result = await initializeDatabase();
      
      if (result.success) {
        setStatus('success');
        // Wait a moment before completing
        setTimeout(() => {
          onComplete();
        }, 1500);
      } else {
        setStatus('error');
        setError(result.error || 'Failed to initialize database');
      }
    } catch (err: any) {
      setStatus('error');
      setError(err.message || 'An unexpected error occurred');
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-r from-[#fcf5e7] to-[#e9ddc5] flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 max-w-md w-full">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          {status === 'idle' || status === 'initializing' ? (
            <div className="relative">
              <Database className="size-16 sm:size-20 text-[#0f6b7e]" />
              {status === 'initializing' && (
                <Loader2 className="size-8 text-[#ffc95e] absolute -top-2 -right-2 animate-spin" />
              )}
            </div>
          ) : status === 'success' ? (
            <CheckCircle className="size-16 sm:size-20 text-green-500" />
          ) : (
            <XCircle className="size-16 sm:size-20 text-red-500" />
          )}
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0f6b7e] text-center mb-4">
          {status === 'idle' && 'Preparing Database'}
          {status === 'initializing' && 'Loading Laws Database'}
          {status === 'success' && 'Database Ready!'}
          {status === 'error' && 'Initialization Failed'}
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6">
          {status === 'idle' && 'Setting up your legal database...'}
          {status === 'initializing' && 'Loading Algerian data protection laws and explanations...'}
          {status === 'success' && 'All laws have been loaded successfully!'}
          {status === 'error' && error}
        </p>

        {/* Progress */}
        {status === 'initializing' && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="size-2 bg-[#0f6b7e] rounded-full animate-pulse"></div>
              <span>Loading Law 18-07 (2018)...</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="size-2 bg-[#0f6b7e] rounded-full animate-pulse"></div>
              <span>Loading Law 25-11 (2025)...</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="size-2 bg-[#0f6b7e] rounded-full animate-pulse"></div>
              <span>Loading article explanations...</span>
            </div>
          </div>
        )}

        {/* Retry Button */}
        {status === 'error' && (
          <button
            onClick={handleInitialize}
            className="w-full bg-[#0f6b7e] text-white py-3 rounded-full hover:bg-[#0d5a6a] transition-colors font-medium"
          >
            Retry Initialization
          </button>
        )}

        {/* Success Animation */}
        {status === 'success' && (
          <div className="flex justify-center">
            <div className="size-12 border-4 border-[#ffc95e] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
}
