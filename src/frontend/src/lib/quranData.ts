import type { QuranSurah } from "../types";

export const QURAN_DATA: QuranSurah[] = [
  {
    number: 1,
    arabicName: "الْفَاتِحَة",
    englishName: "Al-Fatihah",
    meaning: "The Opening",
    totalVerses: 7,
    verses: [
      {
        surahNumber: 1,
        verseNumber: 1,
        arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Bismillahir rahmanir raheem",
        englishTranslation:
          "In the name of Allah, the Most Gracious, the Most Merciful.",
        words: [
          { arabic: "بِسْمِ", transliteration: "Bismi", meaning: "In the name" },
          { arabic: "اللَّهِ", transliteration: "Allahi", meaning: "of Allah" },
          {
            arabic: "الرَّحْمَٰنِ",
            transliteration: "Ar-Rahmani",
            meaning: "the Most Gracious",
          },
          {
            arabic: "الرَّحِيمِ",
            transliteration: "Ar-Raheem",
            meaning: "the Most Merciful",
          },
        ],
      },
      {
        surahNumber: 1,
        verseNumber: 2,
        arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        transliteration: "Alhamdu lillahi rabbil 'aalameen",
        englishTranslation:
          "All praise is due to Allah, Lord of all the worlds.",
      },
      {
        surahNumber: 1,
        verseNumber: 3,
        arabicText: "الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Ar-rahmanir raheem",
        englishTranslation: "The Most Gracious, the Most Merciful.",
      },
      {
        surahNumber: 1,
        verseNumber: 4,
        arabicText: "مَالِكِ يَوْمِ الدِّينِ",
        transliteration: "Maliki yawmid-deen",
        englishTranslation: "Master of the Day of Judgment.",
      },
      {
        surahNumber: 1,
        verseNumber: 5,
        arabicText: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        transliteration: "Iyyaka na'budu wa iyyaka nasta'een",
        englishTranslation: "It is You we worship and You we ask for help.",
      },
      {
        surahNumber: 1,
        verseNumber: 6,
        arabicText: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        transliteration: "Ihdinas-siratal mustaqeem",
        englishTranslation: "Guide us to the straight path —",
      },
      {
        surahNumber: 1,
        verseNumber: 7,
        arabicText: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        transliteration:
          "Siratal lazeena an'amta 'alaihim, ghayril maghdubi 'alaihim wa lad-daalleen",
        englishTranslation:
          "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray.",
      },
    ],
  },
  {
    number: 2,
    arabicName: "الْبَقَرَة",
    englishName: "Al-Baqarah",
    meaning: "The Cow",
    totalVerses: 286,
    verses: [
      {
        surahNumber: 2,
        verseNumber: 1,
        arabicText: "الٓمٓ",
        transliteration: "Alif Lam Meem",
        englishTranslation: "Alif, Lam, Meem.",
      },
      {
        surahNumber: 2,
        verseNumber: 2,
        arabicText: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ",
        transliteration: "Zalikal kitabu la rayba feehi hudal lil-muttaqeen",
        englishTranslation:
          "This is the Book about which there is no doubt, a guidance for those conscious of Allah.",
      },
      {
        surahNumber: 2,
        verseNumber: 3,
        arabicText: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
        transliteration:
          "Allazeena yu'minoona bil-ghaybi wa yuqeemoona as-salaata wa mimma razaqnaahum yunfiqoon",
        englishTranslation:
          "Who believe in the unseen, establish prayer, and spend out of what We have provided for them.",
      },
      {
        surahNumber: 2,
        verseNumber: 255,
        arabicText: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ",
        transliteration:
          "Allahu la ilaha illa huwal-hayyul qayyum, la ta'khudhuhu sinatun wa la nawm",
        englishTranslation:
          "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep.",
      },
      {
        surahNumber: 2,
        verseNumber: 286,
        arabicText: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        transliteration: "La yukallifullahu nafsan illa wus'aha",
        englishTranslation:
          "Allah does not burden a soul beyond that it can bear.",
      },
    ],
  },
];
