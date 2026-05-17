import type { DuaCategory } from "../types";

export const DUA_CATEGORIES: DuaCategory[] = [
  {
    id: "morning",
    name: "Morning Azkar",
    arabicName: "أذكار الصباح",
    icon: "🌅",
    duas: [
      {
        id: "morning-1",
        category: "morning",
        title: "Morning Remembrance",
        arabic:
          "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        transliteration:
          "Asbahna wa asbahal mulku lillah, wal hamdu lillah, la ilaha illallahu wahdahu la shareeka lah",
        translation:
          "We have entered a new morning and with it all dominion belongs to Allah. Praise is to Allah. None has the right to be worshipped except Allah, alone, without partner.",
        source: "Abu Dawud 4/317",
        benefit: "Recite once each morning for protection throughout the day",
      },
      {
        id: "morning-2",
        category: "morning",
        title: "Seeking Refuge",
        arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
        transliteration:
          "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namootu wa ilaykan-nushoor",
        translation:
          "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the Resurrection.",
        source: "At-Tirmidhi 5/466",
      },
      {
        id: "morning-3",
        category: "morning",
        title: "Ayat al-Kursi Morning",
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
        transliteration: "Allahu la ilaha illa huwal-hayyul qayyoom",
        translation:
          "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence.",
        source: "Quran 2:255",
        benefit: "Recite Ayat al-Kursi every morning for protection",
      },
    ],
  },
  {
    id: "evening",
    name: "Evening Azkar",
    arabicName: "أذكار المساء",
    icon: "🌙",
    duas: [
      {
        id: "evening-1",
        category: "evening",
        title: "Evening Remembrance",
        arabic:
          "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        transliteration:
          "Amsayna wa amsal mulku lillah, wal hamdu lillah, la ilaha illallahu wahdahu la shareeka lah",
        translation:
          "We have entered a new evening and with it all dominion belongs to Allah. Praise is to Allah. None has the right to be worshipped except Allah, alone, without partner.",
        source: "Abu Dawud 4/317",
      },
      {
        id: "evening-2",
        category: "evening",
        title: "Evening Protection",
        arabic: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ",
        transliteration:
          "Allahumma inni amsaytu ushhiduka wa ushidu hamalata arshik wa mala'ikataka wa jami'a khalqik",
        translation:
          "O Allah, as I enter this evening I ask You, the bearers of Your throne, Your angels and all of Your creation to witness that You are Allah, none has the right to be worshipped except You, alone, without partner.",
        source: "Abu Dawud 4/317",
      },
      {
        id: "evening-3",
        category: "evening",
        title: "Seeking Forgiveness Evening",
        arabic: "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        transliteration:
          "Astaghfirullaha alladhi la ilaha illa huwal-hayyul qayyomu wa atoobu ilaih",
        translation:
          "I seek the forgiveness of Allah, besides Whom none has the right to be worshipped, the Ever-Living, the Sustainer, and I repent to Him.",
        source: "Abu Dawud & At-Tirmidhi",
        benefit:
          "Whoever says this will be forgiven even if they fled from the battlefield.",
      },
    ],
  },
  {
    id: "sleep",
    name: "Before Sleep",
    arabicName: "دعاء النوم",
    icon: "😴",
    duas: [
      {
        id: "sleep-1",
        category: "sleep",
        title: "Before Sleeping",
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        transliteration: "Bismika Allahumma amootu wa ahya",
        translation: "In Your name O Allah, I die and I live.",
        source: "Al-Bukhari 11/113",
      },
      {
        id: "sleep-2",
        category: "sleep",
        title: "Al-Kafirun Before Sleep",
        arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ — لَا أَعْبُدُ مَا تَعْبُدُونَ",
        transliteration: "Qul ya ayyuhal kafiroon, la a'budu ma ta'budoon",
        translation:
          "Recite Surah Al-Kafirun before sleeping — it is a declaration of disavowal from polytheism.",
        source: "Abu Dawud & At-Tirmidhi",
        benefit:
          "The Prophet ﷺ used to recite the last two Surahs of Quran before sleeping.",
      },
    ],
  },
  {
    id: "waking",
    name: "After Waking",
    arabicName: "دعاء الاستيقاظ",
    icon: "🌄",
    duas: [
      {
        id: "waking-1",
        category: "waking",
        title: "Upon Waking",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        transliteration:
          "Alhamdu lillahil ladhi ahyana ba'da ma amatana wa ilayhin-nushoor",
        translation:
          "Praise is to Allah Who gives us life after He has caused us to die and to Him is the return.",
        source: "Al-Bukhari 11/113",
      },
      {
        id: "waking-2",
        category: "waking",
        title: "Praise on Waking",
        arabic: "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ",
        transliteration:
          "Allahumma lakal-hamd, anta nooris-samawati wal-ardi wa man feehinn",
        translation:
          "O Allah, praise be to You. You are the Light of the heavens and the earth and whoever is in them.",
        source: "Al-Bukhari 3/3",
      },
    ],
  },
  {
    id: "meals",
    name: "Meals",
    arabicName: "دعاء الطعام",
    icon: "🍽️",
    duas: [
      {
        id: "meals-1",
        category: "meals",
        title: "Before Eating",
        arabic: "بِسْمِ اللَّهِ",
        transliteration: "Bismillah",
        translation: "In the name of Allah.",
        source: "At-Tirmidhi 2/346",
        benefit:
          "Say this before eating. If you forget, say: Bismillahi fi awwalihi wa akhirih",
      },
      {
        id: "meals-2",
        category: "meals",
        title: "After Eating",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        transliteration:
          "Alhamdu lillahil ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
        translation:
          "Praise be to Allah Who fed me this and provided it for me without any might or power on my part.",
        source: "At-Tirmidhi 5/507",
        benefit:
          "Whoever recites this after eating, his past sins will be forgiven.",
      },
    ],
  },
  {
    id: "travel",
    name: "Travel",
    arabicName: "دعاء السفر",
    icon: "✈️",
    duas: [
      {
        id: "travel-1",
        category: "travel",
        title: "Beginning a Journey",
        arabic:
          "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
        transliteration:
          "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrineen wa inna ila rabbina lamunqaliboon",
        translation:
          "Glory be to Him Who has provided this for us though we could never have had it by our own efforts. Surely, unto our Lord we are returning.",
        source: "Abu Dawud 3/34",
      },
      {
        id: "travel-2",
        category: "travel",
        title: "Returning from Travel",
        arabic: "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ",
        transliteration: "Ayiboona ta'iboona 'abidoona lirabbina hamidoon",
        translation: "We return repentant, worshipping, and praising our Lord.",
        source: "Al-Bukhari 3/1089",
      },
    ],
  },
  {
    id: "mosque",
    name: "Entering Mosque",
    arabicName: "دخول المسجد",
    icon: "🕌",
    duas: [
      {
        id: "mosque-1",
        category: "mosque",
        title: "Entering the Mosque",
        arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        transliteration: "Allahummaf-tah li abwaba rahmatik",
        translation: "O Allah, open for me the gates of Your mercy.",
        source: "Muslim 1/494",
        benefit: "Enter with right foot and recite this supplication",
      },
    ],
  },
];
