import { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { AcademyCourse, AcademyLesson, Language } from '../types/simulator';
import { ACADEMY_COURSES } from '../data/academy';
import { TRANSLATIONS } from '../data/translations';

interface AcademyViewProps {
  lang: Language;
}

export function AcademyView({ lang }: AcademyViewProps) {
  const t = TRANSLATIONS[lang];
  const [selectedCourse, setSelectedCourse] = useState<AcademyCourse | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<AcademyLesson | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  if (selectedLesson) {
    const isAllCorrect = selectedLesson.quiz.every(
      (q, idx) => quizAnswers[idx] === q.correctIndex
    );

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => {
            setSelectedLesson(null);
            setQuizAnswers({});
            setSubmittedQuiz(false);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E7A] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.academy.backToList}
        </button>

        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 space-y-6">
          <div>
            <div className="text-xs font-semibold text-[#164E7A]">
              {selectedCourse?.title[lang]}
            </div>
            <h1 className="mt-1 text-2xl font-bold text-[#0F2740]">{selectedLesson.title[lang]}</h1>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-[#0F2740]">{t.academy.theoryTitle}</h2>
            <p className="text-sm leading-relaxed text-[#4A5C6F]">{selectedLesson.theory[lang]}</p>
          </div>

          {selectedLesson.exampleDialogue.length > 0 && (
            <div className="space-y-3 rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-5">
              <h2 className="text-base font-bold text-[#0F2740]">{t.academy.dialogueTitle}</h2>
              <div className="space-y-3 text-sm">
                {selectedLesson.exampleDialogue.map((d, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="font-semibold text-[#164E7A]">{d.speaker[lang]}:</span>
                    <span className="text-[#152332]">{d.text[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedLesson.quiz.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#E5ECF2]">
              <h2 className="text-base font-bold text-[#0F2740]">{t.academy.quizTitle}</h2>
              {selectedLesson.quiz.map((q, qIdx) => (
                <div key={qIdx} className="space-y-3 rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-5">
                  <p className="text-sm font-semibold text-[#152332]">{q.question[lang]}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = quizAnswers[qIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (!submittedQuiz) {
                              setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx });
                            }
                          }}
                          className={`w-full text-left rounded-xl border p-3 text-xs transition-colors ${
                            isSelected
                              ? 'border-[#164E7A] bg-[#164E7A]/10 font-bold text-[#0F2740]'
                              : 'border-[#DCE4EC] bg-white text-[#152332] hover:bg-[#F4F7FA]'
                          }`}
                        >
                          {opt[lang]}
                        </button>
                      );
                    })}
                  </div>
                  {submittedQuiz && (
                    <div
                      className={`mt-2 rounded-lg p-3 text-xs ${
                        quizAnswers[qIdx] === q.correctIndex
                          ? 'bg-[#F4FAF7] text-[#1E7E58] border border-[#BEE0CE]'
                          : 'bg-[#FDF4F4] text-[#B83B3B] border border-[#ECC2C2]'
                      }`}
                    >
                      {quizAnswers[qIdx] === q.correctIndex ? t.academy.correctAnswer : t.academy.wrongAnswer}{' '}
                      {q.explanation[lang]}
                    </div>
                  )}
                </div>
              ))}

              {!submittedQuiz ? (
                <button
                  type="button"
                  onClick={() => setSubmittedQuiz(true)}
                  disabled={Object.keys(quizAnswers).length < selectedLesson.quiz.length}
                  className="rounded-lg bg-[#164E7A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#103B5E] disabled:opacity-45"
                >
                  {t.academy.submitQuiz}
                </button>
              ) : (
                <div className="text-xs font-semibold text-[#1E7E58]">
                  {isAllCorrect ? '✅ Barcha javoblar to‘g‘ri!' : '⚠️ Qayta urinib ko‘ring.'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (selectedCourse) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedCourse(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E7A] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.academy.backToList}
        </button>

        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8">
          <span className="text-xs font-semibold text-[#164E7A]">{selectedCourse.category[lang]}</span>
          <h1 className="mt-1 text-2xl font-bold text-[#0F2740]">{selectedCourse.title[lang]}</h1>
          <p className="mt-2 text-sm text-[#4A5C6F]">{selectedCourse.description[lang]}</p>

          <div className="mt-6 space-y-4">
            <h2 className="text-base font-bold text-[#0F2740]">Darslar ro‘yxati</h2>
            <div className="divide-y divide-[#EAEFF5] rounded-xl border border-[#DCE4EC] overflow-hidden">
              {selectedCourse.lessons.map((les) => (
                <button
                  key={les.id}
                  type="button"
                  onClick={() => setSelectedLesson(les)}
                  className="flex w-full items-center justify-between p-4.5 text-left bg-white hover:bg-[#FAFBFD] transition-colors"
                >
                  <div>
                    <div className="text-sm font-bold text-[#0F2740]">{les.title[lang]}</div>
                    <div className="mt-0.5 text-xs text-[#617386]">
                      {les.durationMinutes} {t.library.minutesUnit}
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-[#708294]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-[#0F2740] dark:text-white">{t.academy.title}</h1>
        <p className="mt-1.5 text-sm text-[#4A5C6F] dark:text-slate-300">{t.academy.subtitle}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {ACADEMY_COURSES.map((course) => (
          <div
            key={course.id}
            className="flex flex-col justify-between rounded-2xl border border-[#DCE4EC] bg-white p-6 transition-all hover:border-[#164E7A] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div>
              <div className="text-xs font-semibold text-[#164E7A] dark:text-amber-400">{course.category[lang]}</div>
              <h2 className="mt-1 text-lg font-bold text-[#0F2740] dark:text-white">{course.title[lang]}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5C6F] dark:text-slate-300">{course.description[lang]}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#EAEFF5] pt-4 dark:border-slate-800">
              <span className="text-xs text-[#617386] dark:text-slate-400">
                {course.lessons.length} {t.academy.lessonsCount}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCourse(course)}
                className="rounded-lg bg-[#164E7A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B5E] dark:bg-[#164E7A] dark:hover:bg-[#1E6299]"
              >
                {t.academy.startLesson}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
