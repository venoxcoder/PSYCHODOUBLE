import { AcademyCourse } from '../types/simulator';

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course_comm_basics',
    title: {
      uz: 'Kasbiy muloqot asoslari',
      ru: 'Основы профессионального общения',
      en: 'Professional Communication Fundamentals',
    },
    category: {
      uz: 'Kommunikatsiya',
      ru: 'Коммуникация',
      en: 'Communication',
    },
    description: {
      uz: 'Muloqot madaniyati, xizmat etiketining asosiy qoidalari va birinchi taassurotni shakllantirish sirlari.',
      ru: 'Культура общения, основные правила служебного этикета и формирование первого впечатления.',
      en: 'Culture of communication, rules of service etiquette, and first impression management.',
    },
    lessons: [
      {
        id: 'les_1_1',
        title: {
          uz: '01. Xizmat muloqotining oltin qoidalari',
          ru: '01. Золотые правила служебного общения',
          en: '01. Golden Rules of Professional Communication',
        },
        durationMinutes: 6,
        theory: {
          uz: 'Xizmat ko‘rsatish va davlat idoralarida muloqot madaniyati xolislik, hurmat va aniqlikka asoslanadi. Har bir murojaatchi o‘zini e’tibor markazida his qilishi, lekin ayni paytda qonuniy tartib buzilmasligi muhim.',
          ru: 'Культура общения в сфере услуг и госсекторе базируется на беспристрастности, уважении и ясности. Важно, чтобы каждый посетитель чувствовал внимание, но при этом соблюдался регламент.',
          en: 'Communication culture in service and public sectors is based on impartiality, respect, and clarity. Every visitor should feel valued while regulations remain strictly upheld.',
        },
        exampleDialogue: [
          {
            speaker: { uz: 'Fuqaro', ru: 'Гражданин', en: 'Citizen' },
            text: {
              uz: 'Assalomu alaykum, men ma’lumot olish uchun kelgan edim.',
              ru: 'Здравствуйте, я пришёл за справкой.',
              en: 'Hello, I came here to obtain information.',
            },
          },
          {
            speaker: { uz: 'Mutaxassis', ru: 'Специалист', en: 'Specialist' },
            text: {
              uz: 'Va alaykum assalom. Marhamat, sizni eshitaman. Qanday masalada murojaat qilyapsiz?',
              ru: 'Здравствуйте. Пожалуйста, слушаю вас. По какому вопросу вы обратились?',
              en: 'Hello. Please go ahead, I am listening. What inquiry brings you here today?',
            },
          },
        ],
        quiz: [
          {
            question: {
              uz: 'Xizmat muloqotining asosiy tamoyili nima?',
              ru: 'Каков главный принцип служебного общения?',
              en: 'What is the core principle of professional communication?',
            },
            options: [
              {
                uz: 'Xolislik, hurmat va qonuniylik',
                ru: 'Беспристрастность, уважение и законность',
                en: 'Impartiality, respect, and legality',
              },
              {
                uz: 'Iложи boricha tezroq qutulish',
                ru: 'Сделать всё как можно быстрее',
                en: 'Get rid of the person as quickly as possible',
              },
              {
                uz: 'Faqat shaxsiy fikrni bildirish',
                ru: 'Высказывать только личное мнение',
                en: 'Expressing personal opinions only',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Xolislik va hurmat professional muloqotning asosi hisoblanadi.',
              ru: 'Беспристрастность и уважение — фундамент профессионального диалога.',
              en: 'Impartiality and respect form the foundation of professional dialogue.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_active_listening',
    title: {
      uz: 'Faol tinglash texnikasi',
      ru: 'Техника активного слушания',
      en: 'Active Listening Technique',
    },
    category: {
      uz: 'Psixologiya',
      ru: 'Психология',
      en: 'Psychology',
    },
    description: {
      uz: 'Suhbatdoshni to‘g‘ri tushunish, fikrini bo‘lmasdan tinglash va asosiy mazmunni aks ettirish.',
      ru: 'Правильное понимание собеседника, умение слушать без перебивания и отражение сути.',
      en: 'Proper understanding of the interlocutor, listening without interruption, and reflecting core issues.',
    },
    lessons: [
      {
        id: 'les_2_1',
        title: {
          uz: '01. Tinglash va eshitish o‘rtasidagi farq',
          ru: '01. Разница между слышать и слушать',
          en: '01. Difference Between Hearing and Listening',
        },
        durationMinutes: 5,
        theory: {
          uz: 'Eshitish — bu j fiziologik jarayon, tinglash esa — ongli ravishda e’tibor qaratish va suhbatdoshning ichki ma’nosini anglashdir.',
          ru: 'Слышать — это физиологический процесс, а слушать — осознанное внимание и понимание скрытого смысла.',
          en: 'Hearing is a physiological process, whereas listening requires conscious attention and grasping the underlying meaning.',
        },
        exampleDialogue: [
          {
            speaker: { uz: 'Fuqaro', ru: 'Гражданин', en: 'Citizen' },
            text: {
              uz: 'Hujjatlarimni uch martalab topshirdim, lekin natija yo‘q.',
              ru: 'Я подавал документы трижды, но результата нет.',
              en: 'I submitted my documents three times, but there is no result.',
            },
          },
          {
            speaker: { uz: 'Mutaxassis', ru: 'Специалист', en: 'Specialist' },
            text: {
              uz: 'Uch marta topshirganingizga qaramay natija bo‘lmagani sizni haqli ravishda charchatgan. Keling, sababini tekshirib ko‘ramiz.',
              ru: 'То есть вас действительно утомило, что процедура затянулась после трёх попыток. Давайте проверим причину.',
              en: 'So you are naturally exhausted that the process stalled after three attempts. Let us check the exact cause.',
            },
          },
        ],
        quiz: [
          {
            question: {
              uz: 'Faol tinglashning asosiy belgisi nima?',
              ru: 'Каков главный признак активного слушания?',
              en: 'What is the primary indicator of active listening?',
            },
            options: [
              {
                uz: 'Suhbatdosh fikrini qisqacha takrorlash va tasdiqlash',
                ru: 'Краткое повторение и подтверждение мысли собеседника',
                en: 'Briefly restating and confirming the interlocutor thought',
              },
              {
                uz: 'Gapirayotganda tez-tez bo‘lib turish',
                ru: 'Часто перебивать собеседника',
                en: 'Interrupting frequently while speaking',
              },
              {
                uz: 'Faqat o‘z fikrini o‘tkazish',
                ru: 'Настаивать только на своем',
                en: 'Insisting solely on your own point',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Oflarativ aks ettirish orqali suhbatdosh o‘zi tinglanayotganini his qiladi.',
              ru: 'Через отражение человек понимает, что его действительно услышали.',
              en: 'Through reflection, the person realizes they are genuinely heard.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_empathy',
    title: {
      uz: 'Empatiya va hissiy intellekt',
      ru: 'Эмпатия и эмоциональный интеллект',
      en: 'Empathy & Emotional Intelligence',
    },
    category: {
      uz: 'Psixologiya',
      ru: 'Психология',
      en: 'Psychology',
    },
    description: {
      uz: 'Insonning hissiy holatini tushunish, validatsiya qilish va ishonch muhitini yaratish.',
      ru: 'Понимание эмоционального состояния человека, валидация и создание атмосферы доверия.',
      en: 'Understanding emotional states, validation, and fostering an environment of trust.',
    },
    lessons: [
      {
        id: 'les_3_1',
        title: {
          uz: '01. Validatsiya nima?',
          ru: '01. Что такое валидация эмоций?',
          en: '01. What is Emotional Validation?',
        },
        durationMinutes: 7,
        theory: {
          uz: 'Validatsiya — bu shaxsning hissiyotlarini qoralмасdan, ularni tushunish va tan olishdir. «Sizning xavotiringiz tabiiy» iborasi mojarolarni oldini oladi.',
          ru: 'Валидация — это признание права человека на его эмоции без осуждения. Фраза «ваше беспокойство понятно» снимает агрессию.',
          en: 'Validation is acknowledging a person’s feelings without judgment. Saying "your concern is understandable" defuses aggression.',
        },
        exampleDialogue: [
          {
            speaker: { uz: 'Fuqaro', ru: 'Гражданин', en: 'Citizen' },
            text: {
              uz: 'Nega shunchalik uzoq tekshirasizlar, men axir vaqtini yo‘qotyapman!',
              ru: 'Почему вы так долго всё проверяете, я теряю время!',
              en: 'Why do you check everything for so long, I am wasting time!',
            },
          },
          {
            speaker: { uz: 'Mutaxassis', ru: 'Специалист', en: 'Specialist' },
            text: {
              uz: 'Kutish vaqtining cho‘zilishi sizga noqulaylik tug‘dirganini tushunaman.',
              ru: 'Я понимаю, что задержка создаёт для вас сильные неудобства.',
              en: 'I understand that the delay is causing significant inconvenience for you.',
            },
          },
        ],
        quiz: [
          {
            question: {
              uz: 'Validatsiyaning maqsadi nima?',
              ru: 'Какова цель валидации эмоций?',
              en: 'What is the purpose of emotional validation?',
            },
            options: [
              {
                uz: 'Insonning his-tuyg‘usini tan olib, shaxsiy qabul qilishni kamaytirish',
                ru: 'Признать чувства человека и снять напряжение',
                en: 'Acknowledge human feelings and reduce interpersonal tension',
              },
              {
                uz: 'Hamma narsaga rozilik berish',
                ru: 'Соглашаться со всеми требованиями',
                en: 'Agreeing to all demands unconditionally',
              },
              {
                uz: 'Muloqotni tezroq tugatish',
                ru: 'Быстрее закончить разговор',
                en: 'Ending the conversation quickly',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Validatsiya insonning hissiyotini qonuniy deb bilib, ziddiyatni yumshatadi.',
              ru: 'Валидация легитимирует переживания и сглаживает конфликт.',
              en: 'Validation legitimizes feelings and softens conflict.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_conflictology',
    title: {
      uz: 'Konfliktologiya asoslari',
      ru: 'Основы конфликтологии',
      en: 'Conflict Resolution Basics',
    },
    category: {
      uz: 'Konflikt',
      ru: 'Конфликт',
      en: 'Conflict',
    },
    description: {
      uz: 'Ziddiyatlarning kelib chiqish sabablari, ularning bosqichlari va oldini olish usullari.',
      ru: 'Причины возникновения конфликтов, их этапы и способы профилактики.',
      en: 'Causes of conflicts, their stages, and prevention methods.',
    },
    lessons: [
      {
        id: 'les_4_1',
        title: {
          uz: '01. Nizolarning anatomiyasi',
          ru: '01. Анатомия конфликтов',
          en: '01. Anatomy of Conflicts',
        },
        durationMinutes: 6,
        theory: {
          uz: 'Har qanday nizo yashirin ehtiyoj, buzilgan kutishlar yoki tushunmovchilikdan boshlanadi. Xodim sifatida siz olovga yog‘ sepmay, vaziyatni xotirjam tahlil qilishingiz kerak.',
          ru: 'Любой конфликт начинается с неудовлетворённой потребности или неоправданных ожиданий. Ваша задача — не подливать масло в огонь.',
          en: 'Every conflict starts with unmet needs or dashed expectations. Your task is to analyze calmly rather than add fuel to the fire.',
        },
        exampleDialogue: [],
        quiz: [
          {
            question: {
              uz: 'Nizo paytida birinchi qadam nima bo‘lishi kerak?',
              ru: 'Каков первый шаг во время конфликта?',
              en: 'What should be the first step during a conflict?',
            },
            options: [
              {
                uz: 'Ovozni pasaytirish va hissiy barqarorlikni saqlash',
                ru: 'Понизить голос и сохранить самообладание',
                en: 'Lower your voice and maintain composure',
              },
              {
                uz: 'Darhol baland ovozda o‘z haq ekanligini isbotlash',
                ru: 'Громко доказывать свою правоту',
                en: 'Loudly prove you are right',
              },
              {
                uz: 'Xonadan chiqib ketish',
                ru: 'Уйти из помещения',
                en: 'Leave the room immediately',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Xotirjamlik va past ohang ziddiyatning kuchayishini to‘xtatadi.',
              ru: 'Спокойный тон останавливает эскалацию.',
              en: 'A calm tone halts escalation.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_deescalation',
    title: {
      uz: 'Konfliktlarni deeskalatsiya qilish',
      ru: 'Деэскалация конфликтов',
      en: 'Conflict De-escalation',
    },
    category: {
      uz: 'Deeskalatsiya',
      ru: 'Деэскалация',
      en: 'De-escalation',
    },
    description: {
      uz: 'Jahli chiqqan va tajovuzkor suhbatdoshlar bilan muloqot qilishning 5 bosqichli modeli.',
      ru: '5-шаговая модель взаимодействия с раздражёнными и агрессивными собеседниками.',
      en: '5-step interaction model for dealing with irritated and aggressive interlocutors.',
    },
    lessons: [
      {
        id: 'les_5_1',
        title: {
          uz: '01. 5 bosqichli deeskalatsiya modeli',
          ru: '01. 5-шаговая модель деэскалации',
          en: '01. The 5-Step De-escalation Model',
        },
        durationMinutes: 8,
        theory: {
          uz: '1. Pauza va barqarorlik. 2. Validatsiya. 3. Faol tinglash. 4. Aniqlovchi savol. 5. Qonuniy yechim taklifi.',
          ru: '1. Пауза и устойчивость. 2. Валидация. 3. Активное слушание. 4. Уточняющий вопрос. 5. Решение.',
          en: '1. Pause & stability. 2. Validation. 3. Active listening. 4. Clarifying question. 5. Lawful solution.',
        },
        exampleDialogue: [],
        quiz: [
          {
            question: {
              uz: 'Deeskalatsiya modelining ikkinchi bosqichi nima?',
              ru: 'Каков второй шаг модели деэскалации?',
              en: 'What is the second step of the de-escalation model?',
            },
            options: [
              {
                uz: 'Hissiyotni tan olish (Validatsiya)',
                ru: 'Признание эмоций (Валидация)',
                en: 'Emotional validation',
              },
              {
                uz: 'Jarima yozish',
                ru: 'Выписать штраф',
                en: 'Issue a fine',
              },
              {
                uz: 'Muloqotni to‘xtatish',
                ru: 'Прекратить общение',
                en: 'Stop communicating',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Validatsiya ikkinchi muhim qadam hisoblanadi.',
              ru: 'Валидация — важнейший второй шаг.',
              en: 'Validation is the vital second step.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_self_regulation',
    title: {
      uz: 'Hissiy o‘z-o‘zini boshqarish',
      ru: 'Эмоциональная саморегуляция',
      en: 'Emotional Self-Regulation',
    },
    category: {
      uz: 'Psixologiya',
      ru: 'Психология',
      en: 'Psychology',
    },
    description: {
      uz: 'Kasbiy yonish (burnout) oldini olish va stress paytida emotsiyalarni jilovlash.',
      ru: 'Профилактика выгорания и управление эмоциями в стрессовых ситуациях.',
      en: 'Preventing burnout and managing emotions during stressful encounters.',
    },
    lessons: [
      {
        id: 'les_6_1',
        title: {
          uz: '01. Nafas olish texnikalari va psixologik himoya',
          ru: '01. Дыхательные техники и психологическая защита',
          en: '01. Breathing Techniques & Psychological Defense',
        },
        durationMinutes: 5,
        theory: {
          uz: 'Og‘ir suhbatdan so‘ng e’tiborni qaratish, chuqur nafas olish va shaxsiy chegaralarni himoya qilish qobiliyati xodimning sog‘lig‘ini saqlaydi.',
          ru: 'Способность сделать паузу, глубокий вдох и ментально отделиться от агрессии клиента сохраняет здоровье сотрудника.',
          en: 'The ability to pause, take a deep breath, and mentally detach from client aggression preserves staff wellbeing.',
        },
        exampleDialogue: [],
        quiz: [
          {
            question: {
              uz: 'Stress paytida eng tez yordam beradigan usul qaysi?',
              ru: 'Какой метод помогает быстрее всего снять стресс в моменте?',
              en: 'What method helps relieve stress fastest in the moment?',
            },
            options: [
              {
                uz: 'Sekin chuqur nafas olish (4 soniya nafas olish, 4 soniya ushlab turish)',
                ru: 'Медленное глубокое дыхание (4 сек вдох, 4 сек задержка)',
                en: 'Slow deep breathing (4s inhale, 4s hold)',
              },
              {
                uz: 'Baland ovozda baqirish',
                ru: 'Закричать в ответ',
                en: 'Shouting back',
              },
              {
                uz: 'Hech narsa qilmaslik',
                ru: 'Ничего не делать',
                en: 'Doing nothing',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Chuqur nafas nerv tizimini tinchlantiradi.',
              ru: 'Глубокое дыхание успокаивает нервную систему.',
              en: 'Deep breathing calms the nervous system.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_ethics',
    title: {
      uz: 'Kasbiy etika va chegaralar',
      ru: 'Профессиональная этика и границы',
      en: 'Professional Ethics & Boundaries',
    },
    category: {
      uz: 'Etika',
      ru: 'Этика',
      en: 'Ethics',
    },
    description: {
      uz: 'Xizmat odobi, korrupsiyaga qarshi kurash va qonuniy chegaralarga qat’iy amal qilish.',
      ru: 'Служебная этика, противодействие коррупции и соблюдение законных границ.',
      en: 'Service ethics, anti-corruption compliance, and strict adherence to legal boundaries.',
    },
    lessons: [
      {
        id: 'les_7_1',
        title: {
          uz: '01. Xizmat chegaralari va qonuniylik',
          ru: '01. Служебные границы и законность',
          en: '01. Service Boundaries & Legality',
        },
        durationMinutes: 6,
        theory: {
          uz: 'Xodim har qanday vaziyatda qonunchilik talablariga va xizmat yo‘riqnomalariga amal qilishi shart. Istisno yoki norasmiy kelishuvlarga yo‘l qo‘yilmaydi.',
          ru: 'Сотрудник обязан строго соблюдать закон и регламенты. Никакие личные просьбы не оправдывают отход от правил.',
          en: 'An employee must strictly follow legislation and service regulations. No personal requests justify bypassing rules.',
        },
        exampleDialogue: [],
        quiz: [
          {
            question: {
              uz: 'Agar fuqaro qoidadan istisno qilishni so‘rasa, nima qilish kerak?',
              ru: 'Как поступить, если гражданин просит сделать исключение из правил?',
              en: 'What should you do if a citizen asks for an exception to the rules?',
            },
            options: [
              {
                uz: 'Xotirjam, ammo qat’iy ravishda qonuniy tartibni tushuntirish va rad etish',
                ru: 'Спокойно, но твердо объяснить регламент и отказать',
                en: 'Calmly yet firmly explain regulations and refuse',
              },
              {
                uz: 'Shaxsiy munosabat uchun bajarib berish',
                ru: 'Сделать одолжение из личных соображений',
                en: 'Do a personal favor',
              },
              {
                uz: 'Javob bermasdan qochish',
                ru: 'Проигнорировать просьбу',
                en: 'Ignore the request',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Qonuniy tartib har doim ustuvordir.',
              ru: 'Закон и регламент всегда превыше всего.',
              en: 'Legislation and regulations always take precedence.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'course_difficult_people',
    title: {
      uz: 'Qiyin suhbatdoshlar bilan ishlash',
      ru: 'Работа со сложными собеседниками',
      en: 'Working with Difficult Interlocutors',
    },
    category: {
      uz: 'Kommunikatsiya',
      ru: 'Коммуникация',
      en: 'Communication',
    },
    description: {
      uz: 'Manipulyatorlar, jahl ustidagilar va yopiq shaxslar bilan samarali muloqot strategiyalari.',
      ru: 'Стратегии общения с манипуляторами, агрессорами и замкнутыми людьми.',
      en: 'Communication strategies for dealing with manipulators, aggressors, and closed individuals.',
    },
    lessons: [
      {
        id: 'les_8_1',
        title: {
          uz: '01. Qiyin tipdagi shaxslar bilan ishlash sirlari',
          ru: '01. Стратегии общения со сложными типами людей',
          en: '01. Strategies for Difficult Personality Types',
        },
        durationMinutes: 7,
        theory: {
          uz: 'Har bir qiyin suhbatdosh ortida ma’lum bir psixologik ehtiyoj yotadi. To‘g‘ri yondashuv va aniq savollar orqali har qanday muloqotni konstruktiv o‘ringa olib chiqish mumkin.',
          ru: 'За каждым сложным поведением стоит скрытая потребность. Правильная тактика позволяет вернуть диалог в конструктивное русло.',
          en: 'Behind every difficult behavior lies an underlying need. The right tactics can steer any dialogue into a constructive channel.',
        },
        exampleDialogue: [],
        quiz: [
          {
            question: {
              uz: 'Manipulyator bosim o‘tkazganda nima qilish kerak?',
              ru: 'Как реагировать на давление манипулятора?',
              en: 'How to respond to a manipulator pressure?',
            },
            options: [
              {
                uz: 'Emotsional reaksiyaga berilmasdan, faktlar va tartibga tayanib gapirish',
                ru: 'Не поддаваться эмоциям, опираться на факты и регламент',
                en: 'Avoid emotional reaction, rely on facts and procedures',
              },
              {
                uz: 'Jahl bilan baqirish',
                ru: 'Кричать в ответ',
                en: 'Shout back angrily',
              },
              {
                uz: 'Hamma shartiga rozi bo‘lish',
                ru: 'Согласиться со всеми условиями',
                en: 'Agree to all their conditions',
              },
            ],
            correctIndex: 0,
            explanation: {
              uz: 'Faktlar va xotirjamlik manipulyatsiyaning kuchini yo‘qotadi.',
              ru: 'Факты и спокойствие нейтрализуют манипуляцию.',
              en: 'Facts and calm neutralize manipulation.',
            },
          },
        ],
      },
    ],
  },
];
