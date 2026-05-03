'use client';

import { Award, BookOpenCheck, CircleAlert, TrendingUp } from 'lucide-react';
import { useData } from '@/context/DataContext';

const getResultTone = (percentage: number) => {
  if (percentage >= 80) {
    return {
      label: 'Excellent',
      accent: 'text-emerald-700',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      bar: 'bg-emerald-500',
      pill: 'bg-emerald-100 text-emerald-700',
    };
  }

  if (percentage >= 50) {
    return {
      label: 'Average',
      accent: 'text-orange-700',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      bar: 'bg-orange-500',
      pill: 'bg-orange-100 text-orange-700',
    };
  }

  return {
    label: 'Needs Improvement',
    accent: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
    bar: 'bg-red-500',
    pill: 'bg-red-100 text-red-700',
  };
};

export default function ResultsPage() {
  const { quizResults } = useData();
  const hasResults = quizResults.length > 0;
  const averageScore = Math.round(
    quizResults.reduce((total, result) => total + result.percentage, 0) / Math.max(quizResults.length, 1)
  );
  const passedCount = quizResults.filter((result) => result.status === 'Passed').length;
  const topResult = hasResults
    ? quizResults.reduce(
        (best, result) => (result.percentage > best.percentage ? result : best),
        quizResults[0]
      )
    : null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Results</h1>
          <p className="text-sm text-muted-foreground">Your latest quiz performance and subject-wise marks.</p>
        </div>
        <span className="w-fit rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
          {quizResults.length} quizzes attempted
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-muted bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-3 text-3xl font-bold text-white">{averageScore}%</p>
        </div>

        <div className="rounded-lg border border-muted bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Passed</p>
            <BookOpenCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-white">
            {passedCount}/{quizResults.length}
          </p>
        </div>

        <div className="rounded-lg border border-muted bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Best Quiz</p>
            <Award className="h-5 w-5 text-orange-500" />
          </div>
          <p className="mt-3 truncate text-lg font-bold text-white">{topResult?.title ?? 'No quiz yet'}</p>
          <p className="text-sm text-muted-foreground">
            {topResult ? `${topResult.percentage}% in ${topResult.subject}` : 'Results will appear after a quiz'}
          </p>
        </div>
      </div>

      {hasResults ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {quizResults.map((result) => {
            const tone = getResultTone(result.percentage);

            return (
              <article
                key={result.id}
                className={`rounded-lg border ${tone.border} ${tone.bg} p-5 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${tone.pill}`}>
                        {tone.label}
                      </span>
                      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-muted-foreground">
                        {result.status}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-white">{result.title}</h2>
                    <p className="text-sm font-medium text-muted-foreground">{result.subject} - {result.date}</p>
                  </div>

                  <div className="shrink-0 rounded-lg bg-white/80 px-4 py-3 text-center shadow-sm">
                    <p className={`text-3xl font-black ${tone.accent}`}>{result.percentage}%</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      {result.marksObtained}/{result.totalMarks} marks
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="h-3 overflow-hidden rounded-full bg-white">
                    <div
                      className={`h-full rounded-full ${tone.bar}`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="font-semibold text-muted-foreground">
                      Rank {result.rank ?? '-'}
                    </span>
                    <span className={`flex items-center gap-1 font-bold ${tone.accent}`}>
                      {result.percentage < 50 && <CircleAlert className="h-4 w-4" />}
                      {tone.label}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex h-56 items-center justify-center rounded-lg border border-dashed border-muted bg-card text-muted-foreground">
          Quiz results will appear here.
        </div>
      )}

      <div className="rounded-lg border border-muted bg-card p-4 text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-500" /> Good: 80% and above</span>
          <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-orange-500" /> Average: 50% to 79%</span>
          <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-red-500" /> Bad: below 50%</span>
        </div>
      </div>
    </div>
  );
}
