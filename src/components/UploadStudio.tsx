import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Play,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { SAMPLE_CSV_TEMPLATE, SAMPLE_JSON_TEMPLATE } from '../data';
import { QuizMode, QuizPack } from '../types/quiz';
import { ParseResult, parseQuizResource } from '../utils/parser';

interface UploadStudioProps {
  onSaveAndStart: (quiz: QuizPack, mode: QuizMode) => void;
  onSaveOnly: (quiz: QuizPack) => void;
}

export const UploadStudio: React.FC<UploadStudioProps> = ({ onSaveAndStart, onSaveOnly }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [fileName, setFileName] = useState('custom-quiz.json');
  const [parsed, setParsed] = useState<ParseResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [launchMode, setLaunchMode] = useState<QuizMode>('practice');

  const handleParse = (text: string, name: string, titleOverride?: string) => {
    setError(null);
    if (!text.trim()) {
      setParsed(null);
      return;
    }
    try {
      const result = parseQuizResource(text, name, titleOverride ?? customTitle);
      setParsed(result);
    } catch (err) {
      setParsed(null);
      setError(err instanceof Error ? err.message : 'Unable to parse file.');
    }
  };

  const handleFile = async (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'json' && ext !== 'csv') {
      setError('Please upload a .json or .csv file.');
      return;
    }
    const text = await file.text();
    setFileName(file.name);
    setRawText(text);
    const defaultTitle = file.name.replace(/\.(json|csv)$/i, '').replace(/[_-]+/g, ' ');
    if (!customTitle) setCustomTitle(defaultTitle);
    handleParse(text, file.name, customTitle || defaultTitle);
  };

  const downloadTemplate = (type: 'json' | 'csv') => {
    const content = type === 'json' ? SAMPLE_JSON_TEMPLATE : SAMPLE_CSV_TEMPLATE;
    const blob = new Blob([content], {
      type: type === 'json' ? 'application/json' : 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quizzy-template.${type}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>JSON & CSV Quiz Generator</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Upload Your Resource & Play Instantly
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Drop a JSON or CSV question bank. Even if options are omitted, Quizzy generates
            plausible distractors automatically so you can practice right away.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => downloadTemplate('json')}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-violet-500/50 hover:text-violet-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Sample JSON</span>
          </button>
          <button
            type="button"
            onClick={() => downloadTemplate('csv')}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Sample CSV</span>
          </button>
        </div>
      </div>

      {/* Dropzone + Form */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition-all ${
              dragOver
                ? 'scale-[1.01] border-cyan-400 bg-cyan-500/10'
                : 'border-slate-700 bg-slate-900/60 hover:border-violet-500/60 hover:bg-slate-900'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,application/json,text/csv"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300">
              <UploadCloud className="h-7 w-7" />
            </div>
            <p className="font-display text-base font-bold text-white">
              Drag & Drop `.json` or `.csv` file here
            </p>
            <p className="mt-1 text-xs text-slate-400">
              or click to browse from your computer
            </p>
            <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 rounded-full bg-slate-800/80 px-2.5 py-1">
                <FileText className="h-3 w-3 text-violet-400" /> JSON Array / Object
              </span>
              <span className="flex items-center gap-1 rounded-full bg-slate-800/80 px-2.5 py-1">
                <FileSpreadsheet className="h-3 w-3 text-cyan-400" /> CSV with Headers
              </span>
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Quiz Name
                </label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => {
                    setCustomTitle(e.target.value);
                    if (rawText.trim()) handleParse(rawText, fileName, e.target.value);
                  }}
                  placeholder="e.g., DBMS Revision Bank"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Launch Mode
                </label>
                <select
                  value={launchMode}
                  onChange={(e) => setLaunchMode(e.target.value as QuizMode)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="practice">Gamified Practice (Instant Answers)</option>
                  <option value="exam">Timed Exam Mode (Submit at End)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">
                  Or Paste JSON / CSV Directly
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setFileName('sample-hcl.json');
                    setCustomTitle('Sample HCL Quick Bank');
                    setRawText(SAMPLE_JSON_TEMPLATE);
                    handleParse(SAMPLE_JSON_TEMPLATE, 'sample-hcl.json', 'Sample HCL Quick Bank');
                  }}
                  className="text-[11px] font-semibold text-cyan-400 hover:underline"
                >
                  Load Example JSON
                </button>
              </div>
              <textarea
                rows={7}
                value={rawText}
                onChange={(e) => {
                  const val = e.target.value;
                  setRawText(val);
                  const detectedName = val.trim().startsWith('[') || val.trim().startsWith('{')
                    ? 'pasted.json'
                    : 'pasted.csv';
                  setFileName(detectedName);
                  handleParse(val, detectedName);
                }}
                placeholder='Paste JSON [{"question": "...", "options": [...], "answer": "..."}] or CSV rows...'
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-slate-200 placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Validation & Preview Panel */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/75 p-5 lg:col-span-2">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">Live Parse Preview</h2>

            {error && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {!parsed && !error && (
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 text-xs leading-relaxed text-slate-400">
                <p className="font-semibold text-slate-200">Supported Fields:</p>
                <ul className="mt-2 list-disc space-y-1 pl-4">
                  <li>
                    <code className="text-cyan-300">question</code> &{' '}
                    <code className="text-cyan-300">answer</code> (required)
                  </li>
                  <li>
                    <code className="text-violet-300">options</code> array or{' '}
                    <code className="text-violet-300">option_a..option_d</code> CSV columns
                  </li>
                  <li>
                    <code className="text-emerald-300">topic</code>,{' '}
                    <code className="text-emerald-300">section</code>,{' '}
                    <code className="text-emerald-300">code</code>,{' '}
                    <code className="text-emerald-300">explanation</code>
                  </li>
                </ul>
              </div>
            )}

            {parsed && (
              <div className="space-y-3 animate-pop-in">
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Ready! Parsed {parsed.quiz.questions.length} question(s) into “
                    {parsed.quiz.title}”.
                  </span>
                </div>

                {parsed.warnings.map((w, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] text-amber-200"
                  >
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{w}</span>
                  </div>
                ))}

                <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                  {parsed.quiz.questions.slice(0, 6).map((q) => (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase text-cyan-400">
                        <span>{q.topic}</span>
                        <span>Q{q.question_number}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 font-medium text-slate-200">{q.question}</p>
                      <p className="mt-1 text-[11px] text-emerald-400">Ans: {q.answer}</p>
                    </div>
                  ))}
                  {parsed.quiz.questions.length > 6 && (
                    <p className="text-center text-[11px] text-slate-500">
                      + {parsed.quiz.questions.length - 6} more questions
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {parsed && (
            <div className="mt-5 space-y-2 pt-3">
              <button
                type="button"
                onClick={() => onSaveAndStart(parsed.quiz, launchMode)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-violet-500"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                <span>Save & Start Quiz Now</span>
              </button>
              <button
                type="button"
                onClick={() => onSaveOnly(parsed.quiz)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Save to Arena Library
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
