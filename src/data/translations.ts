import { CompetencyKey, Difficulty, Language, TrainingGoal } from '../types/simulator';

export const COMPETENCY_KEYS: CompetencyKey[] = [
  'respect',
  'listening',
  'empathy',
  'clarification',
  'deescalation',
];

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      dashboard: string;
      simulator: string;
      aiChat: string;
      aiVideoChat: string;
      scenarios: string;
      academy: string;
      history: string;
      methodology: string;
      profile: string;
      newSession: string;
    };
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    sidebar: {
      collapse: string;
      expand: string;
      settingsTitle: string;
      languageLabel: string;
      scenarioLabel: string;
      difficultyLabel: string;
      goalLabel: string;
      audioLabel: string;
      audioOn: string;
      audioOff: string;
      startButton: string;
      evaluateTitle: string;
      disclaimer: string;
    };
    difficulties: Record<Difficulty, { label: string; desc: string; timerSec: number | null }>;
    goals: Record<TrainingGoal, string>;
    competencies: Record<CompetencyKey, { label: string; short: string; desc: string }>;
    dashboard: {
      title: string;
      subtitle: string;
      sessionsCount: string;
      avgScore: string;
      avgEmpathy: string;
      avgDeescalation: string;
      recentTitle: string;
      recommendedTitle: string;
      personalTipsTitle: string;
      startQuick: string;
      emptyHistory: string;
    };
    welcome: {
      title: string;
      lead: string;
      howTitle: string;
      steps: string[];
      featuresTitle: string;
      features: { title: string; detail: string }[];
      note: string;
    };
    stage: {
      stepOf: string;
      difficultyPrefix: string;
      tensionLabel: string;
      trustLabel: string;
      timerLabel: string;
      unlimited: string;
      paused: string;
      pauseBtn: string;
      resumeBtn: string;
      citizenLabel: string;
      officerLabel: string;
      yourTurn: string;
      hintBtn: string;
      hintTitle: string;
      speakBtn: string;
      speaking: string;
      transcriptToggle: string;
      transcriptEmpty: string;
      nextStep: string;
      viewResults: string;
      restart: string;
      timeoutNotice: string;
      keyboardTip: string;
      states: {
        agitated: string;
        guarded: string;
        cooperative: string;
        high: string;
        moderate: string;
        low: string;
      };
      qualities: {
        optimal: string;
        partial: string;
        escalating: string;
      };
      techniquePrefix: string;
    };
    aiChat: {
      title: string;
      subtitle: string;
      placeholder: string;
      sendBtn: string;
      endChatBtn: string;
      statusConnected: string;
      statusDemo: string;
      hintPrompt: string;
      goalReached: string;
      evaluating: string;
    };
    results: {
      title: string;
      overallScore: string;
      avgResponse: string;
      finalTension: string;
      finalTrust: string;
      radarTitle: string;
      breakdownTitle: string;
      recommendationsTitle: string;
      replayTitle: string;
      yourChoice: string;
      optimalChoice: string;
      printBtn: string;
      copyBtn: string;
      copied: string;
      retryBtn: string;
      newBtn: string;
      summaryStrong: string;
      summaryMedium: string;
      summaryNeedsWork: string;
      secUnit: string;
      hintsUsedLabel: string;
    };
    library: {
      title: string;
      subtitle: string;
      filterAll: string;
      filterBuiltIn: string;
      filterCustom: string;
      stepsCount: string;
      minutesUnit: string;
      launchBtn: string;
      launchAiBtn: string;
      deleteBtn: string;
      createToggle: string;
      cancelCreate: string;
      builderTitle: string;
      builderName: string;
      builderRole: string;
      builderCategory: string;
      builderDesc: string;
      builderStepSay: string;
      builderOptOptimal: string;
      builderOptPartial: string;
      builderOptBad: string;
      builderRationale: string;
      saveScenario: string;
      validationError: string;
      bioLabel: string;
      traitsLabel: string;
    };
    academy: {
      title: string;
      subtitle: string;
      lessonsCount: string;
      startLesson: string;
      theoryTitle: string;
      dialogueTitle: string;
      quizTitle: string;
      submitQuiz: string;
      correctAnswer: string;
      wrongAnswer: string;
      backToList: string;
      completedBadge: string;
    };
    history: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      startNow: string;
      sessionsCount: string;
      avgScore: string;
      bestSkill: string;
      focusSkill: string;
      recentTitle: string;
      clearBtn: string;
      colDate: string;
      colScenario: string;
      colDifficulty: string;
      colScore: string;
      colTime: string;
      colMode: string;
      colAction: string;
      inspectBtn: string;
      backToList: string;
    };
    methodology: {
      title: string;
      subtitle: string;
      frameworkTitle: string;
      frameworkSteps: { step: string; title: string; detail: string }[];
      ethicsTitle: string;
      ethicsPoints: string[];
    };
    profile: {
      title: string;
      subtitle: string;
      nameLabel: string;
      titleLabel: string;
      orgLabel: string;
      saveBtn: string;
      savedSuccess: string;
      statsHeader: string;
    };
    theme: {
      label: string;
      light: string;
      dark: string;
      system: string;
    };
    footer: string;
  }
> = {
  uz: {
    nav: {
      dashboard: 'Bosh sahifa',
      simulator: 'Simulyator',
      aiChat: 'AI Suhbatdosh',
      aiVideoChat: 'AI Video & Ovoz',
      scenarios: 'Ssenariylar',
      academy: 'Akademiya',
      history: 'Tarix va tahlil',
      methodology: 'Metodika',
      profile: 'Profil',
      newSession: 'Yangi mashg‘ulot',
    },
    hero: {
      kicker: 'AI-Powered Professional Communication Trainer',
      title: 'PSYCHO-DOUBLE 2.0',
      subtitle:
        'Murakkab muloqot va deeskalatsiya vaziyatlarini AI-subyektlar bilan erkin suhbatda mashq qiling, qarorlaringizni tahlil qiling va kasbiy ko‘nikmalarni rivojlantiring.',
    },
    sidebar: {
      collapse: 'Menuni yig‘ish',
      expand: 'Menuni yoyish',
      settingsTitle: 'Mashg‘ulot sozlamalari',
      languageLabel: 'Interfeys tili',
      scenarioLabel: 'Vaziyatni tanlang',
      difficultyLabel: 'Murakkablik darajasi',
      goalLabel: 'Mashq maqsadi',
      audioLabel: 'Ovozli o‘qish (Audio)',
      audioOn: 'Yoqilgan',
      audioOff: 'O‘chirilgan',
      startButton: 'Mashg‘ulotni boshlash',
      evaluateTitle: 'Trenajyor nimalarni baholaydi?',
      disclaimer:
        'Baholash o‘quv maqsadida beriladi. Bu rasmiy attestatsiya yoki psixologik tashxis emas.',
    },
    difficulties: {
      beginner: {
        label: 'Boshlang‘ich',
        desc: 'Vaqtsiz rejim va bosqichma-bosqich psixologik maslahatlar mavjud.',
        timerSec: null,
      },
      intermediate: {
        label: 'O‘rta',
        desc: 'Har bir javob uchun 35 soniya vaqt va real dinamik reaksiya.',
        timerSec: 35,
      },
      high: {
        label: 'Yuqori (Stress-rejim)',
        desc: '20 soniya cheklangan vaqt, yuqori boshlang‘ich keskinlik va qat’iy baholash.',
        timerSec: 20,
      },
    },
    goals: {
      deescalation: 'Keskinlikni pasaytirish',
      active_listening: 'Faol tinglash',
      effective_questioning: 'To‘g‘ri savol berish',
      emotional_stability: 'Hissiy barqarorlik',
    },
    competencies: {
      respect: {
        label: 'Hurmatli murojaat',
        short: 'Hurmat',
        desc: 'Xushmuomalalik, xizmat odobi va shaxsiy chegaralarni saqlash.',
      },
      listening: {
        label: 'Faol tinglash',
        short: 'Tinglash',
        desc: 'Suhbatdosh fikrini bo‘lmasdan qabul qilish va qayta tasdiqlash.',
      },
      empathy: {
        label: 'Empatiya',
        short: 'Empatiya',
        desc: 'Fuqaroning hissiy holatini tan olish va insoniy tushunish bildirish.',
      },
      clarification: {
        label: 'Vaziyatni aniqlashtirish',
        short: 'Aniqlash',
        desc: 'Ochiq va maqsadli savollar orqali muammoning mohiyatini topish.',
      },
      deescalation: {
        label: 'Keskinlikni pasaytirish',
        short: 'Deeskalatsiya',
        desc: 'Nizo xavfini kamaytirish, xotirjam ohang va konstruktiv yechimga burish.',
      },
    },
    dashboard: {
      title: 'Boshqaruv paneli va statistika',
      subtitle: 'Shaxsiy o‘quv natijalari, ko‘nikmalar dinamikasi va tavsiya etilgan ssenariylar.',
      sessionsCount: 'Jami mashg‘ulotlar',
      avgScore: 'O‘rtacha natija',
      avgEmpathy: 'Empatiya ko‘rsatkichi',
      avgDeescalation: 'Deeskalatsiya darajasi',
      recentTitle: 'So‘nggi mashg‘ulotlar',
      recommendedTitle: 'Tavsiya etiladigan vaziyatlar',
      personalTipsTitle: 'Shaxsiy tavsiyalar va tahlil',
      startQuick: 'Boshlash',
      emptyHistory: 'Hali yakunlangan mashg‘ulotlar yo‘q. Simulyatorni sinab ko‘ring!',
    },
    welcome: {
      title: 'Muloqot simulyatsiyasiga xush kelibsiz',
      lead: 'Chap paneldan vaziyat, murakkablik darajasi va mashq maqsadini tanlang. Har bir qaroringiz virtual suhbatdoshning keskinlik va ishonch darajasini real vaqtda o‘zgartiradi.',
      howTitle: 'Simulyatsiya qanday ishlaydi?',
      steps: [
        'Kasbiy vaziyat va murakkablik darajasini tanlaysiz.',
        'Virtual suhbatdoshning murojaatini tinglaysiz va hissiy holatini kuzatasiz.',
        'Eng maqbul javob strategiyasini tanlaysiz yoki AI suhbatda o‘z so‘zingiz bilan yozasiz.',
        'Tizim tanlangan usul, keskinlik o‘zgarishi va psixologik izohni ko‘rsatadi.',
        'Yakunida 5 ta kompetensiya bo‘yicha tahliliy hisobot olasiz.',
      ],
      featuresTitle: 'Trenajyor imkoniyatlari',
      features: [
        {
          title: 'AI Virtual Person',
          detail: 'Erkin matn kiritish va Gemini AI orqali real vaqtda tabiiy muloqot.',
        },
        {
          title: '5 mezonli baholash',
          detail: 'Hurmat, faol tinglash, empatiya, aniqlashtirish va deeskalatsiya bo‘yicha radar-tahlil.',
        },
        {
          title: 'Training Academy',
          detail: 'Kasbiy kommunikatsiya va konfliktologiya bo‘yicha interaktiv darslar va testlar.',
        },
      ],
      note: 'Ushbu platforma o‘quv ssenariylari va AI yordamida avtonom ishlaydi.',
    },
    stage: {
      stepOf: '{current} / {total}-bosqich',
      difficultyPrefix: 'Daraja:',
      tensionLabel: 'Keskinlik',
      trustLabel: 'Ishonch',
      timerLabel: 'Qolgan vaqt',
      unlimited: 'Cheksiz',
      paused: 'Pauza',
      pauseBtn: 'Pauza',
      resumeBtn: 'Davom ettirish',
      citizenLabel: 'FUQARO',
      officerLabel: 'SIZning JAVOBINGIZ',
      yourTurn: 'Siz qanday javob berasiz?',
      hintBtn: 'Psixologik maslahat',
      hintTitle: 'Tavsiya etiladigan taktika',
      speakBtn: 'Ovozda tinglash',
      speaking: 'O‘qilmoqda...',
      transcriptToggle: 'Suhbat tarixi',
      transcriptEmpty: 'Hozircha oldingi bosqichlar yo‘q.',
      nextStep: 'Keyingi bosqich',
      viewResults: 'Yakuniy tahlilni ko‘rish',
      restart: 'Qayta boshlash',
      timeoutNotice: 'Vaqt tugadi! Javob kechikishi vaziyatda noaniqlik va taranglikni oshirdi.',
      keyboardTip: 'Tezkor tugmalar: 1, 2, 3 — javob tanlash · Enter — davom etish',
      states: {
        agitated: 'Keskin / Hayajonli',
        guarded: 'Ehtiyotkor',
        cooperative: 'Hamkorlikka ochiq',
        high: 'Yuqori',
        moderate: 'O‘rta',
        low: 'Past',
      },
      qualities: {
        optimal: 'Maqbul yondashuv',
        partial: 'Qisman maqbul · Rivojlantirish mumkin',
        escalating: 'Keskinlikni kuchaytiruvchi javob',
      },
      techniquePrefix: 'Qo‘llangan usul:',
    },
    aiChat: {
      title: 'AI Virtual Person · Erkin muloqot rejimi',
      subtitle: 'Suhbatdosh bilan matn orqali erkin suhbatlashing. AI real vaqtda munosabat bildirib, kayfiyatini o‘zgartiradi.',
      placeholder: 'Javobingizni yozing (masalan: Tushunaman, keling masalani birgalikda aniqlaymiz...)',
      sendBtn: 'Yuborish',
      endChatBtn: 'Suhbatni yakunlash va tahlil olish',
      statusConnected: 'Gemini AI ulangan',
      statusDemo: 'Simulyatsiya rejimi',
      hintPrompt: 'Eslatma: Empatiya bildiring, sabr bilan eshiting va ochiq savollar bering.',
      goalReached: 'O‘quv maqsadiga erishildi! Suhbatni yakunlab natijani ko‘rishingiz mumkin.',
      evaluating: 'AI tahlil qilmoqda...',
    },
    results: {
      title: 'Mashg‘ulot yakuni va tahlil',
      overallScore: 'Umumiy natija',
      avgResponse: 'O‘rtacha javob vaqti',
      finalTension: 'Yakuniy keskinlik',
      finalTrust: 'Yakuniy ishonch',
      radarTitle: '5 ta kompetensiya profili',
      breakdownTitle: 'Ko‘nikmalar kesimida natija',
      recommendationsTitle: 'Rivojlantirish bo‘yicha tavsiyalar',
      replayTitle: 'Bosqichma-bosqich qarorlar tahlili',
      yourChoice: 'Sizning tanlovingiz',
      optimalChoice: 'Eng maqbul strategiya',
      printBtn: 'Hisobotni chop etish',
      copyBtn: 'Matnni nusxalash',
      copied: 'Nusxalandi',
      retryBtn: 'Shu vaziyatni qayta mashq qilish',
      newBtn: 'Yangi mashg‘ulot tanlash',
      summaryStrong: 'barqaror, empatik va vaziyatni konstruktiv boshqaruvchi yondashuv',
      summaryMedium: 'yaxshi boshlang‘ich ko‘nikma, ayrim bosqichlarda hissiy tan olishni kuchaytirish zarur',
      summaryNeedsWork: 'qo‘shimcha mashq va muloqot texnikalarini qayta tahlil qilish tavsiya etiladi',
      secUnit: 'son',
      hintsUsedLabel: 'Foydalanilgan maslahatlar:',
    },
    library: {
      title: 'Vaziyatlar kutubxonasi va AI Personas',
      subtitle: '10 ta professional persona va hayotiy vaziyatlardan birini tanlang yoki o‘z ssenariyingizni yarating.',
      filterAll: 'Barchasi',
      filterBuiltIn: 'Asosiy vaziyatlar',
      filterCustom: 'Shaxsiy ssenariylar',
      stepsCount: 'bosqich',
      minutesUnit: 'daq',
      launchBtn: 'Strukturaviy simulyatsiya',
      launchAiBtn: 'AI Erkin Chat',
      deleteBtn: 'O‘chirish',
      createToggle: 'Yangi ssenariy yaratish',
      cancelCreate: 'Bekor qilish',
      builderTitle: 'Yangi o‘quv ssenariysi tuzish (3 bosqich)',
      builderName: 'Vaziyat nomi',
      builderRole: 'Suhbatdosh roli',
      builderCategory: 'Yo‘nalish / Toifa',
      builderDesc: 'Vaziyat tavsifi',
      builderStepSay: 'Fuqaro gapi',
      builderOptOptimal: 'Maqbul javob (yuqori ball)',
      builderOptPartial: 'O‘rtacha javob',
      builderOptBad: 'Noto‘g‘ri / keskin javob',
      builderRationale: 'Maqbul javob uchun izoh',
      saveScenario: 'Ssenariyni saqlash',
      validationError: 'Iltimos, vaziyat nomi, tavsifi va barcha bosqich maydonlarini to‘ldiring.',
      bioLabel: 'Persona biografiyasi:',
      traitsLabel: 'Kommunikatsiya xususiyatlari:',
    },
    academy: {
      title: 'Training Academy · O‘quv kurslari',
      subtitle: 'Professional kommunikatsiya, deeskalatsiya va konfliktologiya bo‘yicha mukammal darslar.',
      lessonsCount: 'ta dars',
      startLesson: 'Darsni boshlash',
      theoryTitle: 'Nazariy qism',
      dialogueTitle: 'Namuna muloqot',
      quizTitle: 'Bilimni sinovdan o‘tkazish (Test)',
      submitQuiz: 'Javobni tekshirish',
      correctAnswer: 'To‘g‘ri!',
      wrongAnswer: 'Noto‘g‘ri. Izohni o‘qing:',
      backToList: 'Kurslarga qaytish',
      completedBadge: 'Tugatilgan',
    },
    history: {
      title: 'Mashg‘ulotlar tarixi va o‘sish dinamikasi',
      subtitle: 'Yakunlangan simulyatsiyalar bo‘yicha shaxsiy statistika va kompetensiyalar rivoji.',
      emptyTitle: 'Hali yakunlangan mashg‘ulotlar yo‘q',
      emptyDesc: 'Birinchi simulyatsiyani yakunlaganingizdan so‘ng bu yerda natijalar jadvali va ko‘nikmalar tahlili paydo bo‘ladi.',
      startNow: 'Mashg‘ulotga o‘tish',
      sessionsCount: 'Jami mashg‘ulotlar',
      avgScore: 'O‘rtacha ball',
      bestSkill: 'Eng kuchli ko‘nikma',
      focusSkill: 'E’tibor talab etadi',
      recentTitle: 'So‘nggi mashg‘ulotlar jurnali',
      clearBtn: 'Tarixni tozalash',
      colDate: 'Sana',
      colScenario: 'Vaziyat',
      colDifficulty: 'Daraja',
      colScore: 'Natija',
      colTime: 'Vaqt',
      colMode: 'Rejim',
      colAction: 'Tahlil',
      inspectBtn: 'Ko‘rish',
      backToList: 'Tarixga qaytish',
    },
    methodology: {
      title: 'Kasbiy muloqot metodikasi',
      subtitle: 'PSYCHO-DOUBLE trenajyorida qo‘llaniladigan 5 bosqichli deeskalatsiya modeli va baholash mezonlari.',
      frameworkTitle: '5 bosqichli konstruktiv muloqot algoritmi',
      frameworkSteps: [
        {
          step: '01',
          title: 'Hissiy barqarorlik va pauza',
          detail: 'Suhbatdoshning baland ovozi yoki shubhasiga darhol himoya pozitsiyasidan javob bermaslik, xotirjam nafas va neytral ohangni saqlash.',
        },
        {
          step: '02',
          title: 'Hissiyotni tan olish (Validatsiya)',
          detail: 'Fikrga qo‘shilmasangiz ham, insonning charchoq, xavotir yoki norozilik tuyg‘usini so‘z bilan tan olish.',
        },
        {
          step: '03',
          title: 'Faol tinglash va aks ettirish',
          detail: 'Gapini bo‘lmasdan eshitish, asosiy mazmunni qisqacha umumlashtirish.',
        },
        {
          step: '04',
          title: 'Maqsadli aniqlashtirish',
          detail: 'Bir vaqtda bitta aniq, ochiq yoki tartibli savol berish.',
        },
        {
          step: '05',
          title: 'Qonuniy va aniq yechim taklifi',
          detail: 'Xizmat tartibi, huquqiy chegaralar va keyingi aniq qadamlarni tushunarli, hurmatli tilda bayon qilish.',
        },
      ],
      ethicsTitle: 'Kasbiy etika va chegaralar',
      ethicsPoints: [
        'Hech qanday vaziyatda buyruqbozlik, tahdid yoki shaxsiy yorliq qo‘yishga yo‘l qo‘yilmaydi.',
        'Shaxsiy ma’lumotlar faqat qonunda belgilangan maqsad va tartibda, fuqaroning xabardorligi bilan so‘raladi.',
        'Qonuniy tartibdan chetga chiqish takliflariga xotirjam, ammo qat’iy rad javobi beriladi.',
        'Mazkur trenajyor natijalari faqat o‘quv va o‘z-o‘zini rivojlantirish maqsadida qo‘llaniladi.',
      ],
    },
    profile: {
      title: 'Shaxsiy profil va sozlamalar',
      subtitle: 'Sizning shaxsiy ma’lumotlaringiz, lavozimingiz va o‘quv yutuqlaringiz.',
      nameLabel: 'Ism va Familiya',
      titleLabel: 'Kasb / Lavozim',
      orgLabel: 'Tashkilot / Bo‘lim',
      saveBtn: 'Saqlash',
      savedSuccess: 'Muvaffaqiyatli saqlandi!',
      statsHeader: 'Shaxsiy statistika',
    },
    theme: {
      label: 'Tizim mavzusi',
      light: 'Standart (Yorug‘)',
      dark: 'Qorong‘i',
      system: 'Tizim bo‘yicha',
    },
    footer:
      'PSYCHO-DOUBLE 2.0 — AI-powered professional communication trainer. Haqiqiy xizmat vaziyatlarida qonunchilik va inson huquqlari talablariga amal qilinadi.',
  },
  ru: {
    nav: {
      dashboard: 'Главная',
      simulator: 'Симулятор',
      aiChat: 'AI Собеседник',
      aiVideoChat: 'AI Видео и Голос',
      scenarios: 'Сценарии',
      academy: 'Академия',
      history: 'История и анализ',
      methodology: 'Методика',
      profile: 'Профиль',
      newSession: 'Новая тренировка',
    },
    hero: {
      kicker: 'AI-Powered Professional Communication Trainer',
      title: 'PSYCHO-DOUBLE 2.0',
      subtitle:
        'Отрабатывайте сложные ситуации деэскалации в свободной беседе с AI-персонажами, анализируйте свои решения и развивайте навыки коммуникации.',
    },
    sidebar: {
      collapse: 'Свернуть меню',
      expand: 'Развернуть меню',
      settingsTitle: 'Настройки тренировки',
      languageLabel: 'Язык интерфейса',
      scenarioLabel: 'Выберите ситуацию',
      difficultyLabel: 'Уровень сложности',
      goalLabel: 'Цель упражнения',
      audioLabel: 'Озвучивание реплик',
      audioOn: 'Включено',
      audioOff: 'Выключено',
      startButton: 'Начать тренировку',
      evaluateTitle: 'Что оценивает тренажер?',
      disclaimer:
        'Оценка носит учебный характер и не является официальной аттестацией.',
    },
    difficulties: {
      beginner: {
        label: 'Начальный',
        desc: 'Без ограничения по времени, с тактическими подсказками.',
        timerSec: null,
      },
      intermediate: {
        label: 'Средний',
        desc: '35 секунд на ответ и реалистичная эмоциональная динамика.',
        timerSec: 35,
      },
      high: {
        label: 'Высокий (Стресс-режим)',
        desc: '20 секунд на решение, повышенное исходное напряжение и строгая оценка.',
        timerSec: 20,
      },
    },
    goals: {
      deescalation: 'Снижение напряжения',
      active_listening: 'Активное слушание',
      effective_questioning: 'Точная постановка вопросов',
      emotional_stability: 'Эмоциональная устойчивость',
    },
    competencies: {
      respect: {
        label: 'Уважительное обращение',
        short: 'Уважение',
        desc: 'Вежливость, служебный этикет и соблюдение личных границ.',
      },
      listening: {
        label: 'Активное слушание',
        short: 'Слушание',
        desc: 'Принятие позиции собеседника без перебивания и подтверждение понимания.',
      },
      empathy: {
        label: 'Эмпатия',
        short: 'Эмпатия',
        desc: 'Признание эмоционального состояния гражданина и проявление участия.',
      },
      clarification: {
        label: 'Прояснение ситуации',
        short: 'Прояснение',
        desc: 'Выявление сути проблемы с помощью открытых и последовательных вопросов.',
      },
      deescalation: {
        label: 'Снижение напряжения',
        short: 'Деэскалация',
        desc: 'Снижение риска конфликта, спокойный тон и перевод диалога в конструктив.',
      },
    },
    dashboard: {
      title: 'Панель управления и статистика',
      subtitle: 'Ваши личные результаты обучения, динамика навыков и рекомендованные сценарии.',
      sessionsCount: 'Всего тренировок',
      avgScore: 'Средний балл',
      avgEmpathy: 'Показатель эмпатии',
      avgDeescalation: 'Уровень деэскалации',
      recentTitle: 'Последние сессии',
      recommendedTitle: 'Рекомендуемые сценарии',
      personalTipsTitle: 'Персональные рекомендации и разбор',
      startQuick: 'Начать',
      emptyHistory: 'Завершенных тренировок пока нет. Попробуйте запустить симулятор!',
    },
    welcome: {
      title: 'Добро пожаловать в симулятор общения',
      lead: 'Выберите ситуацию, уровень сложности и цель на левой панели. Каждый ответ меняет уровень напряжения и доверия персонажа.',
      howTitle: 'Как проходит тренировка?',
      steps: [
        'Выбираете профессиональный сценарий и уровень сложности.',
        'Изучаете реплику собеседника и его эмоциональное состояние.',
        'Выбираете стратегию ответа или общаетесь с AI в свободной форме.',
        'Система показывает психологический разбор и сдвиг напряжения.',
        'В конце получаете подробный отчет по 5 компетенциям.',
      ],
      featuresTitle: 'Возможности тренажера',
      features: [
        {
          title: 'AI Virtual Person',
          detail: 'Свободный ввод текста и естественный диалог на базе Gemini AI.',
        },
        {
          title: 'Оценка по 5 компетенциям',
          detail: 'Наглядный радар-график уважения, эмпатии, слушания, прояснения и деэскалации.',
        },
        {
          title: 'Training Academy',
          detail: 'Интерактивные курсы, теория и тесты по конфликтологии.',
        },
      ],
      note: 'Платформа работает автономно на базе сценариев и AI-интеграции.',
    },
    stage: {
      stepOf: 'Этап {current} из {total}',
      difficultyPrefix: 'Уровень:',
      tensionLabel: 'Напряжение',
      trustLabel: 'Доверие',
      timerLabel: 'Осталось',
      unlimited: 'Без таймера',
      paused: 'Пауза',
      pauseBtn: 'Пауза',
      resumeBtn: 'Продолжить',
      citizenLabel: 'ГРАЖДАНИН',
      officerLabel: 'ВАШ ОТВЕТ',
      yourTurn: 'Как вы ответите?',
      hintBtn: 'Психологическая подсказка',
      hintTitle: 'Рекомендуемая тактика',
      speakBtn: 'Озвучить реплику',
      speaking: 'Воспроизведение...',
      transcriptToggle: 'История диалога',
      transcriptEmpty: 'Предыдущих реплик пока нет.',
      nextStep: 'Следующий этап',
      viewResults: 'Смотреть итоги',
      restart: 'Начать заново',
      timeoutNotice: 'Время вышло! Задержка ответа усилила неопределенность.',
      keyboardTip: 'Клавиши: 1, 2, 3 — выбор ответа · Enter — далее',
      states: {
        agitated: 'Напряжен / Возбужден',
        guarded: 'Насторожен',
        cooperative: 'Готов к диалогу',
        high: 'Высокий',
        moderate: 'Средний',
        low: 'Низкий',
      },
      qualities: {
        optimal: 'Оптимальный подход',
        partial: 'Частично верно · Можно усилить',
        escalating: 'Риск эскалации конфликта',
      },
      techniquePrefix: 'Примененный прием:',
    },
    aiChat: {
      title: 'AI Virtual Person · Режим свободной беседы',
      subtitle: 'Общайтесь с персонажем в свободной форме. AI в реальном времени реагирует на ваши слова и меняет эмоциональное состояние.',
      placeholder: 'Введите ваш ответ (например: Понимаю ваше беспокойство, давайте разберем ситуацию...)',
      sendBtn: 'Отправить',
      endChatBtn: 'Завершить беседу и получить отчет',
      statusConnected: 'Gemini AI подключен',
      statusDemo: 'Демо-режим симуляции',
      hintPrompt: 'Подсказка: Проявляйте эмпатию, слушайте внимательно и задавайте конструктивные вопросы.',
      goalReached: 'Цель обучения достигнута! Вы можете завершить диалог и посмотреть аналитику.',
      evaluating: 'AI анализирует диалог...',
    },
    results: {
      title: 'Итоги тренировки и разбор',
      overallScore: 'Общий балл',
      avgResponse: 'Среднее время ответа',
      finalTension: 'Итоговое напряжение',
      finalTrust: 'Итоговое доверие',
      radarTitle: 'Профиль 5 компетенций',
      breakdownTitle: 'Детализация по навыкам',
      recommendationsTitle: 'Персональные рекомендации',
      replayTitle: 'Пошаговый разбор решений',
      yourChoice: 'Ваш выбор',
      optimalChoice: 'Рекомендуемый вариант',
      printBtn: 'Печать отчета',
      copyBtn: 'Копировать отчет',
      copied: 'Скопировано',
      retryBtn: 'Повторить эту ситуацию',
      newBtn: 'Выбрать другую ситуацию',
      summaryStrong: 'устойчивый, эмпатичный и конструктивный стиль ведения диалога',
      summaryMedium: 'хорошая базовая подготовка, в ряде моментов стоит усилить признание эмоций',
      summaryNeedsWork: 'рекомендуется дополнительная практика и разбор приемов деэскалации',
      secUnit: 'сек',
      hintsUsedLabel: 'Использовано подсказок:',
    },
    library: {
      title: 'Библиотека сценариев и AI Personas',
      subtitle: 'Выберите одного из 10 профессиональных персонажей или создайте свой собственный кейс.',
      filterAll: 'Все',
      filterBuiltIn: 'Базовые кейсы',
      filterCustom: 'Мои сценарии',
      stepsCount: 'этапа',
      minutesUnit: 'мин',
      launchBtn: 'Структурный симулятор',
      launchAiBtn: 'AI Свободный чат',
      deleteBtn: 'Удалить',
      createToggle: 'Создать свой сценарий',
      cancelCreate: 'Отмена',
      builderTitle: 'Конструктор нового сценария (3 этапа)',
      builderName: 'Название ситуации',
      builderRole: 'Роль собеседника',
      builderCategory: 'Категория',
      builderDesc: 'Описание ситуации',
      builderStepSay: 'Реплика гражданина',
      builderOptOptimal: 'Оптимальный ответ (высокий балл)',
      builderOptPartial: 'Средний / допустимый ответ',
      builderOptBad: 'Ошибочный / резкий ответ',
      builderRationale: 'Комментарий к оптимальному ответу',
      saveScenario: 'Сохранить сценарий',
      validationError: 'Пожалуйста, заполните название, описание и все поля для 3 этапов.',
      bioLabel: 'Биография персонажа:',
      traitsLabel: 'Особенности коммуникации:',
    },
    academy: {
      title: 'Training Academy · Учебные курсы',
      subtitle: 'Полноценные курсы по профессиональной коммуникации, деэскалации и разрешению конфликтов.',
      lessonsCount: 'уроков',
      startLesson: 'Начать урок',
      theoryTitle: 'Теоретическая часть',
      dialogueTitle: 'Пример диалога',
      quizTitle: 'Проверка знаний (Тест)',
      submitQuiz: 'Проверить ответ',
      correctAnswer: 'Верно!',
      wrongAnswer: 'Неверно. Пояснение:',
      backToList: 'Назад к курсам',
      completedBadge: 'Пройдено',
    },
    history: {
      title: 'История тренировок и прогресс',
      subtitle: 'Личная статистика завершенных симуляций и динамика развития компетенций.',
      emptyTitle: 'Завершенных тренировок пока нет',
      emptyDesc: 'После прохождения первой симуляции здесь появится таблица результатов и анализ сильных сторон.',
      startNow: 'Перейти к симулятору',
      sessionsCount: 'Всего тренировок',
      avgScore: 'Средний балл',
      bestSkill: 'Сильная сторона',
      focusSkill: 'Зона роста',
      recentTitle: 'Журнал последних сессий',
      clearBtn: 'Очистить историю',
      colDate: 'Дата',
      colScenario: 'Ситуация',
      colDifficulty: 'Сложность',
      colScore: 'Результат',
      colTime: 'Ср. время',
      colMode: 'Режим',
      colAction: 'Разбор',
      inspectBtn: 'Открыть',
      backToList: 'Назад к истории',
    },
    methodology: {
      title: 'Методика профессионального общения',
      subtitle: '5-шаговый алгоритм деэскалации и критерии оценки, используемые в тренажере PSYCHO-DOUBLE.',
      frameworkTitle: 'Алгоритм конструктивного диалога',
      frameworkSteps: [
        {
          step: '01',
          title: 'Эмоциональная устойчивость и пауза',
          detail: 'Не отвечать из защитной позиции на повышенный тон или подозрения.',
        },
        {
          step: '02',
          title: 'Признание эмоций (Валидация)',
          detail: 'Вербально признать чувства человека, даже не соглашаясь с сутью требования.',
        },
        {
          step: '03',
          title: 'Активное слушание и отражение',
          detail: 'Дать высказаться и кратко резюмировать суть проблемы.',
        },
        {
          step: '04',
          title: 'Последовательное прояснение',
          detail: 'Задавать по одному точному, открытому или структурирующему вопросу.',
        },
        {
          step: '05',
          title: 'Законное и понятное решение',
          detail: 'Четко и уважительно объяснить порядок действий и правовые рамки.',
        },
      ],
      ethicsTitle: 'Служебная этика и границы',
      ethicsPoints: [
        'Недопустимы приказной тон, угрозы, сарказм или навешивание ярлыков.',
        'Персональные данные запрашиваются строго в рамках регламента.',
        'На просьбы обойти установленный порядок дается твердый отказ.',
        'Результаты тренажера предназначены исключительно для обучения.',
      ],
    },
    profile: {
      title: 'Личный профиль и настройки',
      subtitle: 'Ваши личные данные, должность и учебные достижения.',
      nameLabel: 'Имя и Фамилия',
      titleLabel: 'Должность / Роль',
      orgLabel: 'Организация / Подразделение',
      saveBtn: 'Сохранить',
      savedSuccess: 'Успешно сохранено!',
      statsHeader: 'Личная статистика',
    },
    theme: {
      label: 'Тема оформления',
      light: 'Дефолт (Светлая)',
      dark: 'Тёмная',
      system: 'Системная',
    },
    footer:
      'PSYCHO-DOUBLE 2.0 — учебный коммуникативный тренажер. В реальных ситуациях необходимо строго соблюдать законодательство и права человека.',
  },
  en: {
    nav: {
      dashboard: 'Dashboard',
      simulator: 'Simulator',
      aiChat: 'AI Interlocutor',
      aiVideoChat: 'AI Video & Voice',
      scenarios: 'Scenarios',
      academy: 'Academy',
      history: 'History & Analytics',
      methodology: 'Methodology',
      profile: 'Profile',
      newSession: 'New Training',
    },
    hero: {
      kicker: 'AI-Powered Professional Communication Trainer',
      title: 'PSYCHO-DOUBLE 2.0',
      subtitle:
        'Practice complex de-escalation situations in free dialogue with AI personas, analyze your decisions, and build professional communication skills.',
    },
    sidebar: {
      collapse: 'Collapse menu',
      expand: 'Expand menu',
      settingsTitle: 'Training Settings',
      languageLabel: 'Interface Language',
      scenarioLabel: 'Select Situation',
      difficultyLabel: 'Difficulty Level',
      goalLabel: 'Training Goal',
      audioLabel: 'Speech Synthesis',
      audioOn: 'Enabled',
      audioOff: 'Disabled',
      startButton: 'Start Training',
      evaluateTitle: 'What does the trainer assess?',
      disclaimer:
        'Assessment is for training purposes only and is not an official evaluation.',
    },
    difficulties: {
      beginner: {
        label: 'Beginner',
        desc: 'Untimed mode with tactical psychological guidance available.',
        timerSec: null,
      },
      intermediate: {
        label: 'Intermediate',
        desc: '35 seconds per response and realistic emotional dynamics.',
        timerSec: 35,
      },
      high: {
        label: 'High (Stress Mode)',
        desc: '20 seconds time limit, elevated initial tension, and strict evaluation.',
        timerSec: 20,
      },
    },
    goals: {
      deescalation: 'De-escalation',
      active_listening: 'Active Listening',
      effective_questioning: 'Effective Questioning',
      emotional_stability: 'Emotional Stability',
    },
    competencies: {
      respect: {
        label: 'Respectful Approach',
        short: 'Respect',
        desc: 'Politeness, service etiquette, and respecting personal boundaries.',
      },
      listening: {
        label: 'Active Listening',
        short: 'Listening',
        desc: 'Accepting the interlocutor position without interruption and confirming understanding.',
      },
      empathy: {
        label: 'Empathy',
        short: 'Empathy',
        desc: 'Acknowledging the citizen emotional state and showing genuine care.',
      },
      clarification: {
        label: 'Situation Clarification',
        short: 'Clarification',
        desc: 'Identifying the core problem using open and sequential questions.',
      },
      deescalation: {
        label: 'Tension Reduction',
        short: 'De-escalation',
        desc: 'Lowering conflict risk, maintaining a calm tone, and driving toward constructive solutions.',
      },
    },
    dashboard: {
      title: 'Dashboard & Statistics',
      subtitle: 'Your personal learning results, skill progression, and recommended scenarios.',
      sessionsCount: 'Total Sessions',
      avgScore: 'Average Score',
      avgEmpathy: 'Empathy Index',
      avgDeescalation: 'De-escalation Rate',
      recentTitle: 'Recent Training Sessions',
      recommendedTitle: 'Recommended Scenarios',
      personalTipsTitle: 'Personal Recommendations & Review',
      startQuick: 'Start',
      emptyHistory: 'No completed sessions yet. Try launching the simulator!',
    },
    welcome: {
      title: 'Welcome to the Communication Simulator',
      lead: 'Select a situation, difficulty level, and goal from the left panel. Each decision alters the persona tension and trust in real time.',
      howTitle: 'How training works:',
      steps: [
        'Select a professional scenario and difficulty tier.',
        'Review the interlocutor statement and emotional status.',
        'Choose the optimal strategy or converse freely with AI.',
        'System provides psychological breakdown and tension shifts.',
        'Receive an analytical report across 5 competencies at the end.',
      ],
      featuresTitle: 'Trainer Features',
      features: [
        {
          title: 'AI Virtual Person',
          detail: 'Free-form text input and natural real-time dialogue powered by Gemini AI.',
        },
        {
          title: '5-Competency Scoring',
          detail: 'Visual radar breakdown of respect, empathy, listening, clarification, and de-escalation.',
        },
        {
          title: 'Training Academy',
          detail: 'Interactive courses, theory, and quizzes on conflictology.',
        },
      ],
      note: 'The platform operates autonomously using methodology scenarios and AI integration.',
    },
    stage: {
      stepOf: 'Step {current} of {total}',
      difficultyPrefix: 'Level:',
      tensionLabel: 'Tension',
      trustLabel: 'Trust',
      timerLabel: 'Time left',
      unlimited: 'Unlimited',
      paused: 'Paused',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      citizenLabel: 'CITIZEN',
      officerLabel: 'YOUR RESPONSE',
      yourTurn: 'How do you respond?',
      hintBtn: 'Psychological Hint',
      hintTitle: 'Recommended Tactics',
      speakBtn: 'Read Aloud',
      speaking: 'Speaking...',
      transcriptToggle: 'Dialogue History',
      transcriptEmpty: 'No previous utterances yet.',
      nextStep: 'Next Step',
      viewResults: 'View Results',
      restart: 'Restart',
      timeoutNotice: 'Time is up! Response delay increased uncertainty and tension.',
      keyboardTip: 'Keyboard shortcuts: 1, 2, 3 — select option · Enter — continue',
      states: {
        agitated: 'Agitated / Tense',
        guarded: 'Guarded',
        cooperative: 'Cooperative',
        high: 'High',
        moderate: 'Moderate',
        low: 'Low',
      },
      qualities: {
        optimal: 'Optimal Approach',
        partial: 'Partially Optimal · Can Be Improved',
        escalating: 'Conflict Escalation Risk',
      },
      techniquePrefix: 'Applied Technique:',
    },
    aiChat: {
      title: 'AI Virtual Person · Free Dialogue Mode',
      subtitle: 'Converse freely with the persona in text. AI reacts in real-time and updates its emotional state.',
      placeholder: 'Type your response (e.g., I understand your concern, let us look into this together...)',
      sendBtn: 'Send',
      endChatBtn: 'Finish Chat & Get Report',
      statusConnected: 'Gemini AI Connected',
      statusDemo: 'Simulation Demo Mode',
      hintPrompt: 'Tip: Show empathy, listen patiently, and ask constructive questions.',
      goalReached: 'Learning goal achieved! You can finish the chat and review analytics.',
      evaluating: 'AI is evaluating dialogue...',
    },
    results: {
      title: 'Training Summary & Review',
      overallScore: 'Overall Score',
      avgResponse: 'Avg Response Time',
      finalTension: 'Final Tension',
      finalTrust: 'Final Trust',
      radarTitle: '5-Competency Profile',
      breakdownTitle: 'Skill Breakdown',
      recommendationsTitle: 'Development Recommendations',
      replayTitle: 'Step-by-Step Decision Review',
      yourChoice: 'Your Choice',
      optimalChoice: 'Optimal Strategy',
      printBtn: 'Print Report',
      copyBtn: 'Copy Report',
      copied: 'Copied',
      retryBtn: 'Retry This Situation',
      newBtn: 'Select Another Situation',
      summaryStrong: 'stable, empathetic, and constructive dialogue management style',
      summaryMedium: 'good baseline preparation, though emotional validation should be strengthened in places',
      summaryNeedsWork: 'additional practice and de-escalation technique review recommended',
      secUnit: 's',
      hintsUsedLabel: 'Hints used:',
    },
    library: {
      title: 'Scenario Library & AI Personas',
      subtitle: 'Choose from 10 professional personas or create your own custom case.',
      filterAll: 'All',
      filterBuiltIn: 'Built-in Cases',
      filterCustom: 'My Scenarios',
      stepsCount: 'steps',
      minutesUnit: 'min',
      launchBtn: 'Structured Simulator',
      launchAiBtn: 'AI Free Chat',
      deleteBtn: 'Delete',
      createToggle: 'Create Custom Scenario',
      cancelCreate: 'Cancel',
      builderTitle: 'Custom Scenario Builder (3 steps)',
      builderName: 'Situation Title',
      builderRole: 'Interlocutor Role',
      builderCategory: 'Category',
      builderDesc: 'Situation Description',
      builderStepSay: 'Citizen Utterance',
      builderOptOptimal: 'Optimal Response (High Score)',
      builderOptPartial: 'Partial / Acceptable Response',
      builderOptBad: 'Erroneous / Aggressive Response',
      builderRationale: 'Optimal Response Rationale',
      saveScenario: 'Save Scenario',
      validationError: 'Please fill in the title, description, and all 3 step fields.',
      bioLabel: 'Persona Biography:',
      traitsLabel: 'Communication Traits:',
    },
    academy: {
      title: 'Training Academy · Educational Courses',
      subtitle: 'Comprehensive courses on professional communication, de-escalation, and conflict resolution.',
      lessonsCount: 'lessons',
      startLesson: 'Start Lesson',
      theoryTitle: 'Theoretical Framework',
      dialogueTitle: 'Sample Dialogue',
      quizTitle: 'Knowledge Check (Quiz)',
      submitQuiz: 'Check Answer',
      correctAnswer: 'Correct!',
      wrongAnswer: 'Incorrect. Explanation:',
      backToList: 'Back to Courses',
      completedBadge: 'Completed',
    },
    history: {
      title: 'Training History & Progress',
      subtitle: 'Personal statistics of completed simulations and competency growth dynamics.',
      emptyTitle: 'No Completed Trainings Yet',
      emptyDesc: 'Once you complete your first simulation, the results table and skill analytics will appear here.',
      startNow: 'Go to Simulator',
      sessionsCount: 'Total Sessions',
      avgScore: 'Average Score',
      bestSkill: 'Strongest Skill',
      focusSkill: 'Growth Area',
      recentTitle: 'Recent Session Log',
      clearBtn: 'Clear History',
      colDate: 'Date',
      colScenario: 'Situation',
      colDifficulty: 'Difficulty',
      colScore: 'Result',
      colTime: 'Avg Time',
      colMode: 'Mode',
      colAction: 'Review',
      inspectBtn: 'Open',
      backToList: 'Back to History',
    },
    methodology: {
      title: 'Professional Communication Methodology',
      subtitle: '5-step de-escalation model and evaluation criteria used in PSYCHO-DOUBLE.',
      frameworkTitle: 'Constructive Dialogue Algorithm',
      frameworkSteps: [
        {
          step: '01',
          title: 'Emotional Stability & Pause',
          detail: 'Avoid defensive reactions to raised voices or suspicions; maintain a steady tone.',
        },
        {
          step: '02',
          title: 'Emotional Validation',
          detail: 'Verbally acknowledge the person feelings even when disagreeing with the core demand.',
        },
        {
          step: '03',
          title: 'Active Listening & Reflection',
          detail: 'Allow the interlocutor to speak and briefly summarize the core issue.',
        },
        {
          step: '04',
          title: 'Sequential Clarification',
          detail: 'Ask one precise, open, or structuring question at a time.',
        },
        {
          step: '05',
          title: 'Lawful & Clear Solution',
          detail: 'Clearly and respectfully explain the procedures, legal boundaries, and next steps.',
        },
      ],
      ethicsTitle: 'Professional Ethics & Boundaries',
      ethicsPoints: [
        'Directive tone, threats, sarcasm, or labeling are strictly unacceptable.',
        'Personal data is requested strictly within regulations with transparent explanation.',
        'Firm, polite refusal is given to requests bypassing established procedures.',
        'Trainer results are intended exclusively for training and self-development.',
      ],
    },
    profile: {
      title: 'User Profile & Settings',
      subtitle: 'Your personal information, title, and learning achievements.',
      nameLabel: 'Full Name',
      titleLabel: 'Title / Role',
      orgLabel: 'Organization / Department',
      saveBtn: 'Save Changes',
      savedSuccess: 'Successfully saved!',
      statsHeader: 'Personal Statistics',
    },
    theme: {
      label: 'Theme Appearance',
      light: 'Default (Light)',
      dark: 'Dark',
      system: 'System',
    },
    footer:
      'PSYCHO-DOUBLE 2.0 — AI-powered professional communication trainer. In real service situations, legislation and human rights must be strictly observed.',
  },
};
