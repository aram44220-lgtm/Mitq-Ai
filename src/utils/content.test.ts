import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from '../constants/i18n';
import { SUBJECTS } from '../data/subjects';
import { LESSONS, getLessonsBySubject } from '../data/lessons';
import { EXAMS } from '../data/exams';
import { SUBJECT_REFERENCES } from '../data/subjectReference';
import { PROGRAMMING_LANGUAGES, getLanguageReference } from '../data/programming/index';
import { generateMockAiReply } from '../services/mockAi';
import { createInitialState } from '../services/storage';
import {
  localizeActivity,
  localizeChatSession,
  localizeHomework,
  localizeNotification,
  localizeQuizResult,
  pickText,
} from './localize';

const ARMENIAN_RE = /[\u0531-\u058F]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

function walkStrings(obj: unknown, path = 'root', out: Array<{ path: string; value: string }> = []) {
  if (typeof obj === 'string') {
    out.push({ path, value: obj });
  } else if (Array.isArray(obj)) {
    obj.forEach((item, i) => walkStrings(item, `${path}[${i}]`, out));
  } else if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      walkStrings(value, `${path}.${key}`, out);
    }
  }
  return out;
}

describe('Strict trilingual UI translations (i18n)', () => {
  it('TRANSLATIONS.ru has zero Armenian characters', () => {
    const leaks = walkStrings(TRANSLATIONS.ru, 'ru').filter((s) => ARMENIAN_RE.test(s.value));
    assert.deepEqual(leaks, [], `Found Armenian text in ru translations: ${JSON.stringify(leaks)}`);
  });

  it('TRANSLATIONS.en has zero Armenian or Cyrillic characters', () => {
    const leaks = walkStrings(TRANSLATIONS.en, 'en').filter(
      (s) => ARMENIAN_RE.test(s.value) || CYRILLIC_RE.test(s.value)
    );
    assert.deepEqual(leaks, [], `Found non-English script in en translations: ${JSON.stringify(leaks)}`);
  });

  it('TRANSLATIONS.hy has zero Cyrillic characters', () => {
    const leaks = walkStrings(TRANSLATIONS.hy, 'hy').filter((s) => CYRILLIC_RE.test(s.value));
    assert.deepEqual(leaks, [], `Found Cyrillic text in hy translations: ${JSON.stringify(leaks)}`);
  });
});

describe('All 10 school subjects have rich trilingual content', () => {
  it('has exactly 10 subjects, each with >= 2 lessons, reference, and exam', () => {
    assert.equal(SUBJECTS.length, 10);
    for (const subject of SUBJECTS) {
      assert.ok(subject.title.hy && subject.title.ru && subject.title.en, `Missing title for ${subject.id}`);
      const subjectLessons = getLessonsBySubject(subject.id);
      assert.ok(subjectLessons.length >= 2, `Expected >= 2 lessons for ${subject.id}, got ${subjectLessons.length}`);

      const ref = SUBJECT_REFERENCES[subject.id];
      assert.ok(ref, `Missing SubjectReference for ${subject.id}`);
      assert.ok(ref.intro.hy && ref.intro.ru && ref.intro.en, `Missing intro for ${subject.id}`);
      assert.ok(ref.sections.length >= 1, `No reference sections for ${subject.id}`);

      const hasExam = EXAMS.some((e) => e.subjectId === subject.id);
      assert.ok(hasExam, `Missing exam for ${subject.id}`);

    }
    assert.ok(LESSONS.length >= 20, `Expected >= 20 lessons total, got ${LESSONS.length}`);
  });

  it('keeps non-Armenian-subject formulas and prose pure in ru and en', () => {
    for (const subject of SUBJECTS) {
      const ref = SUBJECT_REFERENCES[subject.id];
      for (const sec of ref.sections) {
        if (subject.id !== 'armenian_lang') {
          assert.ok(!ARMENIAN_RE.test(sec.title.ru), `Armenian char in ${subject.id} ru title`);
          assert.ok(!ARMENIAN_RE.test(sec.summary.ru), `Armenian char in ${subject.id} ru summary`);
          assert.ok(!ARMENIAN_RE.test(sec.title.en), `Armenian char in ${subject.id} en title`);
          assert.ok(!ARMENIAN_RE.test(sec.summary.en), `Armenian char in ${subject.id} en summary`);
        }
        if (sec.formulas) {
          for (const f of sec.formulas) {
            assert.ok(!ARMENIAN_RE.test(f), `Armenian char in formula for ${subject.id}: ${f}`);
            assert.ok(!CYRILLIC_RE.test(f), `Cyrillic char in formula for ${subject.id}: ${f}`);
          }
        }
      }
    }
  });
});

describe('Subject quizzes are complete and localized', () => {
  it('keeps exactly 12 questions and four answer choices per regular subject exam', () => {
    const regularExams = EXAMS.filter((exam) => !exam.isDailyChallenge);
    assert.equal(regularExams.length, 10);
    for (const exam of regularExams) {
      assert.equal(exam.questions.length, 12, `${exam.id} should contain 12 questions`);
      for (const question of exam.questions) {
        assert.equal(question.options.length, 4, `${question.id} should contain four options`);
        assert.ok(question.correctIndex >= 0 && question.correctIndex < 4);
        for (const locale of ['hy', 'ru', 'en'] as const) {
          const text = pickText(question.question, locale);
          assert.ok(text.trim(), `${question.id} has an empty ${locale} prompt`);
        }
      }
    }
  });
});

describe('All 30 programming languages have full trilingual reference handbooks', () => {
  it('covers all 30 languages with intro, 6 sections, and >= 6 cheatsheet rows', () => {
    assert.equal(PROGRAMMING_LANGUAGES.length, 30);
    for (const lang of PROGRAMMING_LANGUAGES) {
      const ref = getLanguageReference(lang.id);
      assert.ok(ref, `Missing LanguageReference for ${lang.id}`);
      assert.ok(ref.intro.hy.trim() && ref.intro.ru.trim() && ref.intro.en.trim(), `Empty intro for ${lang.id}`);
      assert.ok(!ARMENIAN_RE.test(ref.intro.ru), `Armenian char in ${lang.id} ru intro`);
      assert.ok(!ARMENIAN_RE.test(ref.intro.en) && !CYRILLIC_RE.test(ref.intro.en), `Foreign script in ${lang.id} en intro`);
      assert.ok(!CYRILLIC_RE.test(ref.intro.hy), `Cyrillic char in ${lang.id} hy intro`);

      assert.equal(ref.sections.length, 6, `Expected 6 sections for ${lang.id}, got ${ref.sections.length}`);
      for (const sec of ref.sections) {
        assert.ok(sec.title.hy && sec.title.ru && sec.title.en, `Empty section title in ${lang.id}/${sec.id}`);
        assert.ok(sec.summary.hy && sec.summary.ru && sec.summary.en, `Empty section summary in ${lang.id}/${sec.id}`);
        assert.ok(sec.code.trim().length > 0, `Empty code block in ${lang.id}/${sec.id}`);
        assert.ok(!ARMENIAN_RE.test(sec.title.ru) && !ARMENIAN_RE.test(sec.summary.ru), `Armenian leak in ${lang.id}/${sec.id} ru`);
        assert.ok(
          !ARMENIAN_RE.test(sec.title.en) &&
            !CYRILLIC_RE.test(sec.title.en) &&
            !ARMENIAN_RE.test(sec.summary.en) &&
            !CYRILLIC_RE.test(sec.summary.en),
          `Foreign script leak in ${lang.id}/${sec.id} en`
        );
      }

      assert.ok(ref.cheatsheet.length >= 6, `Expected >= 6 cheatsheet rows for ${lang.id}, got ${ref.cheatsheet.length}`);
      for (const row of ref.cheatsheet) {
        assert.ok(row.token.trim().length > 0, `Empty token in ${lang.id} cheatsheet`);
        assert.ok(
          row.description.hy.trim() && row.description.ru.trim() && row.description.en.trim(),
          `Empty cheatsheet description in ${lang.id}`
        );
        assert.ok(!ARMENIAN_RE.test(row.description.ru), `Armenian leak in ${lang.id} cheatsheet ru`);
        assert.ok(
          !ARMENIAN_RE.test(row.description.en) && !CYRILLIC_RE.test(row.description.en),
          `Foreign script leak in ${lang.id} cheatsheet en`
        );
      }
    }
  });
});

describe('Mock AI & dynamic seed localization', () => {
  const sampleQueries = [
    'pythagoras',
    'теорема пифагора',
    'equation 2x+4=10',
    'уравнение',
    'armenian history',
    'история армении',
    'chemistry pH',
    'химия',
    'geography Sevan',
    'география',
    'python loop',
    'программирование',
    'quiz',
    'мини-тест',
    'physics newton',
    'физика',
    'biology dna',
    'биология',
    'english tenses',
    'английский',
    'armenian language',
    'hello world',
  ];

  it('returns pure Russian replies without Armenian characters', () => {
    for (const q of sampleQueries) {
      const res = generateMockAiReply(q, 'ru', false);
      assert.ok(!ARMENIAN_RE.test(res.content), `Armenian leak in ru AI reply for "${q}": ${res.content}`);
      for (const f of res.suggestedFollowUps) {
        assert.ok(!ARMENIAN_RE.test(f), `Armenian leak in ru follow-up for "${q}": ${f}`);
      }
    }
    const attach = generateMockAiReply('', 'ru', true);
    assert.ok(!ARMENIAN_RE.test(attach.content));
  });

  it('returns pure English replies without Armenian or Cyrillic characters', () => {
    for (const q of sampleQueries) {
      const res = generateMockAiReply(q, 'en', false);
      assert.ok(
        !ARMENIAN_RE.test(res.content) && !CYRILLIC_RE.test(res.content),
        `Foreign script leak in en AI reply for "${q}": ${res.content}`
      );
      for (const f of res.suggestedFollowUps) {
        assert.ok(!ARMENIAN_RE.test(f) && !CYRILLIC_RE.test(f), `Foreign script leak in en follow-up for "${q}": ${f}`);
      }
    }
    const attach = generateMockAiReply('', 'en', true);
    assert.ok(!ARMENIAN_RE.test(attach.content) && !CYRILLIC_RE.test(attach.content));
  });

  it('dynamically re-translates all seeded state records cleanly', () => {
    const initial = createInitialState();
    for (const lang of ['ru', 'en'] as const) {
      for (const act of initial.recentActivities) {
        const loc = localizeActivity(act, lang);
        assert.ok(!ARMENIAN_RE.test(loc.title) && !ARMENIAN_RE.test(loc.subtitle), `Activity leak in ${lang}: ${loc.title} / ${loc.subtitle}`);
      }
      for (const n of initial.notifications) {
        const loc = localizeNotification(n, lang);
        assert.ok(!ARMENIAN_RE.test(loc.title) && !ARMENIAN_RE.test(loc.body), `Notif leak in ${lang}: ${loc.title}`);
      }
      for (const hw of initial.homeworkTasks) {
        const loc = localizeHomework(hw, lang);
        assert.ok(!ARMENIAN_RE.test(loc.dueLabel), `HW dueLabel leak in ${lang}: ${loc.dueLabel}`);
        if (hw.subjectId !== 'armenian_lang') {
          assert.ok(!ARMENIAN_RE.test(loc.title), `HW title leak in ${lang}: ${loc.title}`);
        }
      }
      for (const s of initial.chatSessions) {
        const loc = localizeChatSession(s, lang);
        assert.ok(!ARMENIAN_RE.test(loc.title), `Chat title leak in ${lang}: ${loc.title}`);
        for (const m of loc.messages) {
          assert.ok(!ARMENIAN_RE.test(m.content), `Chat msg leak in ${lang}: ${m.content}`);
        }
      }
      for (const q of initial.quizResults) {
        const loc = localizeQuizResult(q, lang);
        assert.ok(!ARMENIAN_RE.test(loc.examTitle), `Quiz leak in ${lang}: ${loc.examTitle}`);
      }
    }
    assert.equal(pickText({ hy: 'ա', ru: 'б', en: 'c' }, 'ru'), 'б');
  });

  it('starts with zero stubbed progress and covers all 30 languages in public/docs/manifest.json', async () => {
    const fs = await import('node:fs');
    const initial = createInitialState();
    assert.equal(initial.profile.streakDays, 0);
    assert.equal(initial.profile.studyMinutesToday, 0);
    assert.equal(initial.profile.totalStudyMinutes, 0);
    assert.equal(initial.completedLessonIds.length, 0);
    assert.equal(initial.quizResults.length, 0);
    assert.equal(initial.homeworkTasks.length, 0);
    assert.equal(initial.recentActivities.length, 0);
    assert.equal(initial.notifications.length, 0);
    for (const s of SUBJECTS) {
      assert.equal(s.baseCompletedOffset, 0, `Subject ${s.id} still has fake baseCompletedOffset`);
    }

    const manifest = JSON.parse(fs.readFileSync('public/docs/manifest.json', 'utf8')) as Record<
      string,
      { en: boolean; ru: boolean; hy: boolean }
    >;
    for (const lang of PROGRAMMING_LANGUAGES) {
      assert.ok(manifest[lang.id], `Missing manifest entry for ${lang.id}`);
      assert.equal(manifest[lang.id].en, true, `Missing EN downloaded doc for ${lang.id}`);
      assert.equal(manifest[lang.id].ru, true, `Missing RU downloaded doc for ${lang.id}`);
    }
  });
});
