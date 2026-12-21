(() => {
  "use strict";

  const STORE_KEY = "lutf-app-state-v1";
  const PRAYERS = [
    {key:"Fajr", name:"الفجر"},
    {key:"Sunrise", name:"الشروق"},
    {key:"Dhuhr", name:"الظهر"},
    {key:"Asr", name:"العصر"},
    {key:"Maghrib", name:"المغرب"},
    {key:"Isha", name:"العشاء"}
  ];
  const OFFLINE_FATIHA = [
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    "الرَّحْمَٰنِ الرَّحِيمِ",
    "مَالِكِ يَوْمِ الدِّينِ",
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
  ];
  const SURAHS = [
    "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"
  ];
  const SURAH_AYAH_COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  const MECCAN_SURAHS = new Set([1,2,6,7,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]);
  const DAILY = [
    {text:"﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", source:"سورة الرعد · ٢٨"},
    {text:"﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ﴾", source:"سورة الحديد · ٤"},
    {text:"﴿ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ﴾", source:"سورة الطلاق · ٣"},
    {text:"﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", source:"سورة الشرح · ٥"}
  ];
  const ADHKAR = {
    "أذكار الصباح":[
      ["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ","مرة واحدة"],
      ["اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ","مرة واحدة"],
      ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ","مرة واحدة"],
      ["اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي","٣ مرات"],
      ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ","مرة واحدة"],
      ["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا","٣ مرات"],
      ["اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ","٤ مرات"],
      ["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ","مرة واحدة"],
      ["حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ","٧ مرات"],
      ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ","١٠٠ مرة"],
      ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","١٠ مرات"],
      ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ","٣ مرات"]
    ],
    "أذكار المساء":[
      ["أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ","مرة واحدة"],
      ["اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ","مرة واحدة"],
      ["اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ","٤ مرات"],
      ["اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ","مرة واحدة"],
      ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ","مرة واحدة"],
      ["اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّماوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ","مرة واحدة"],
      ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ","مرة واحدة"],
      ["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا","٣ مرات"],
      ["حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ","٧ مرات"],
      ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ","٣ مرات"],
      ["بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّماَءِ وَهُوَ السَّميعُ الْعَلِيمُ","٣ مرات"],
      ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","١٠ مرات"],
      ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ","١٠٠ مرة"]
    ],
    "بعد الصلاة":[
      ["أَسْتَغْفِرُ اللَّهَ","٣ مرات"],
      ["اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ","مرة واحدة"],
      ["سُبْحَانَ اللَّهِ","٣٣ مرة"],
      ["الْحَمْدُ لِلَّهِ","٣٣ مرة"],
      ["اللَّهُ أَكْبَرُ","٣٣ مرة"],
      ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","مرة واحدة"],
      ["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ","مرة واحدة"],
      ["قُلْ هُوَ اللَّهُ أَحَدٌ","مرة واحدة بعد كل صلاة"],
      ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","مرة واحدة بعد كل صلاة"],
      ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","مرة واحدة بعد كل صلاة"]
    ],
    "النوم":[
      ["بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا","مرة واحدة"],
      ["اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ","٣ مرات"],
      ["سُبْحَانَ اللَّهِ","٣٣ مرة"],
      ["الْحَمْدُ لِلَّهِ","٣٣ مرة"],
      ["اللَّهُ أَكْبَرُ","٣٤ مرة"],
      ["اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّوْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ","مرة واحدة"],
      ["اللَّهُمَّ رَبَّ السَّماوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ","مرة واحدة"]
    ],
    "الاستيقاظ":[
      ["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ","مرة واحدة"],
      ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","مرة واحدة"]
    ],
    "الدخول والخروج":[
      ["بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا","عند دخول المنزل"],
      ["بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","عند الخروج"],
      ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ","عند الخروج"]
    ],
    "الطعام والشراب":[
      ["بِسْمِ اللَّهِ","قبل الطعام أو الشراب"],
      ["اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ","قبل الطعام"],
      ["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ","بعد الطعام"],
      ["الْحَمْدُ لِلَّهِ الَّذِي سَقَانَا وَرَزَقَنَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ","بعد الشراب"],
      ["بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ","عند نسيان التسمية قبل الأكل"]
    ],
    "الوضوء والمسجد":[
      ["أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ","بعد الوضوء"],
      ["اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ","بعد الوضوء"],
      ["اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ","عند دخول المسجد"],
      ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ","عند دخول الخلاء"],
      ["غُفْرَانَكَ","عند الخروج من الخلاء"]
    ],
    "السفر":[
      ["سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّ لَهُ مُقْرِنِينَ","عند الركوب"],
      ["اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى","في السفر"],
      ["اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ","في السفر"],
      ["آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ","عند العودة"]
    ],
    "لبس الثوب":[
      ["الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ","عند لبس الثوب"],
      ["اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ خَيْرَهُ وَخَيْرَ مَا صُنِعَ لَهُ","عند لبس الثوب"]
    ],
    "الكرب والهم والحزن":[
      ["لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ","دعاء ذي الكرب"],
      ["اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ","دعاء الكرب الشديد"],
      ["اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ وَأَصْلِحْ لِي شَأْنِي كُلَهُ","دعاء للهم والضيق"],
      ["اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ","عند الحاجة"]
    ],
    "المرض والشفاء":[
      ["اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا","دعاء للمريض"],
      ["بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنٍ حَاسِدٍ","الرقية الشرعية"],
      ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ","للوقاية"]
    ],
    "الأمطار والرياح":[
      ["اللَّهُمَّ صَيِّبًا نَافِعًا","عند نزول المطر"],
      ["اللَّهُمَّ اجْعَلْهَا رِيَاحًا وَلَا تَجْعَلْهَا رِيحًا","عند هبوب الريح"],
      ["سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ","عند الرعد"]
    ],
    "عند سماع الأذان":[
      ["يُجيب المسلم المؤذن بالقول مثلَه، وإذا قال: حَيَّ عَلَى الصَّلاَةِ، يقول: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","ردّ الأذان"],
      ["اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ","بعد الأذان"]
    ],
    "المناسبات والأدعية العامة":[
      ["تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ وَأَعَادَهُ اللَّهُ عَلَيْنَا وَعَلَيْكُمْ بِالْخَيْرِ وَالْيُمْنِ وَالْبَرَكَاتِ","تهنئة بعيد"],
      ["جَبَرَ اللَّهُ قَلْبَكَ وَأَحْسَنَ عَزَاءَكَ","عند العزاء"],
      ["بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ","دعاء للمتزوجين"]
    ]
  };
  const HADITH = [
    ["إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى","صحيح البخاري · ١"],
    ["مَنْ لَا يَرْحَمُ لَا يُرْحَمُ","صحيح البخاري · ٥٩٩٧"],
    ["الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ","صحيح البخاري · ٢٩٨٩"],
    ["يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا","صحيح البخاري · ٦٩"]
  ];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const today = () => new Date().toLocaleDateString("en-CA");
  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const freshState = () => ({
    profile:null, theme:"system", prayers:{}, tasbeeh:{date:today(),today:0,total:0},
    tasbeehTarget:33,tasbeehPhrase:"سُبْحَانَ اللَّهِ",
    progress:{}, bookmarks:[], dhikrCounts:{}, settings:{    reminders:false,beforePrayer:false,adhan:false,reminderMinutes:60,lastReminderAt:0},
    location:null, times:Object.fromEntries(PRAYERS.map(p=>[p.key,""]))
  });
  let state;
  try { state = {...freshState(), ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}")}; }
  catch { state = freshState(); }
  if (!state.settings) state.settings=freshState().settings;
  if (!state.progress) state.progress={};
  if (!state.bookmarks) state.bookmarks=[];
  if (!state.dhikrCounts) state.dhikrCounts={};
  if (!state.prayers) state.prayers={};
  state.times={...freshState().times,...(state.times||{})};
  if(!state.location)state.times=freshState().times;
  persist();
  if (state.tasbeeh?.date !== today()) state.tasbeeh={date:today(),today:0,total:state.tasbeeh?.total || 0};
  let selectedCategory="أذكار الصباح", selectedSurah=1, ayahs=[], recognition=null, quranAudio=null, reminderTimer=null, toastTimer=null, repeatRemaining=1, deferredInstallPrompt=null, dhikrReaderIndex=0, dhikrReaderCount=0;

  function persist(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch{notify("تعذّر الحفظ على هذا الجهاز. تحقق من مساحة التخزين.");}}
  function notify(message){let el=$(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.append(el);}el.textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),3000);}
  function verseToday(){const day=Math.floor(Date.now()/86400000);return DAILY[day%DAILY.length];}
  function appMarkup(){
    return `<div class="flower-wash"></div><div class="app-shell">
      <aside class="side-nav"><a class="logo" href="#" data-go="home">لُطْف<small>رفيقك إلى الطمأنينة</small></a><nav class="nav-list">${navButtons()}</nav><div class="nav-foot"><button class="nav-btn" data-go="settings">⚙️ <span>الإعدادات</span></button></div></aside>
      <main class="main-area"><header class="topbar"><div class="greeting" id="greeting"></div><div class="user-tools"><button class="icon-button" data-go="settings" aria-label="الإعدادات">⚙</button><button class="avatar" id="profileButton" aria-label="الحساب">ل</button></div></header>
      <section class="view active" id="view-home">${homeView()}</section>
      <section class="view" id="view-quran">${quranView()}</section>
      <section class="view" id="view-adhkar">${adhkarView()}</section>
      <section class="view" id="view-tasbeeh">${tasbeehView()}</section>
      <section class="view" id="view-qibla">${qiblaView()}</section>
      <section class="view" id="view-hadith">${hadithView()}</section>
      <section class="view" id="view-tafsir">${tafsirView()}</section>
      <section class="view" id="view-content">${contentView()}</section>
      <section class="view" id="view-favorites">${favoritesView()}</section>
      <section class="view" id="view-settings">${settingsView()}</section></main>
      <nav class="mobile-nav">${mobileButtons()}</nav><footer class="footer">المطور منة مكاوي</footer></div>
      <div id="overlay-root"></div>
      <div class="splash" id="splash"><div><h1>لُطْف</h1><p>صدقة جارية عني وعن من سكنوا روحي</p></div><button id="skipSplash">تخطي</button><span class="progress"></span></div>`;
  }
  function navButtons(){return [["home","⌂","الرئيسية"],["quran","۞","القرآن الكريم"],["adhkar","❀","الأذكار"],["tasbeeh","◉","السبحة"],["qibla","◈","القبلة"],["hadith","❝","الأحاديث"],["tafsir","۩","التفسير"],["content","✧","محتوى ديني"],["favorites","☆","المحفوظات"]].map(([id,ico,label])=>`<button class="nav-btn ${id==="home"?"active":""}" data-go="${id}"><span>${ico}</span><span>${label}</span></button>`).join("");}
  function mobileButtons(){return [["home","⌂","الرئيسية"],["quran","۞","القرآن"],["adhkar","❀","الأذكار"],["tasbeeh","◉","السبحة"],["settings","⋯","المزيد"]].map(([id,ico,label])=>`<button data-go="${id}" class="${id==="home"?"active":""}"><span>${ico}</span>${label}</button>`).join("");}
  function homeView(){
    const verse=verseToday();
    return `<div class="home-hero-grid">
        <article class="next-prayer-card" id="next-prayer-card"><div class="next-prayer-ring" id="next-prayer-ring"><span id="next-prayer-percent">0%</span></div><div class="next-prayer-copy"><p>الصلاة القادمة</p><h2 id="next-prayer-name">المغرب</h2><strong id="next-prayer-time">--:--</strong><small id="next-prayer-city">موقعك الحالي</small><b id="next-prayer-countdown">بعد --:--</b></div></article>
        <div class="hero"><div class="hero-copy"><p class="eyebrow">آية اليوم · ${new Intl.DateTimeFormat("ar",{dateStyle:"full"}).format(new Date())}</p><p class="verse">${verse.text}</p><p class="verse-source">${verse.source}</p></div></div>
      </div>
      <div class="section-title"><div><h2>مواقيت اليوم</h2><p>علّمي على صلاتك، ويُحفظ سجلّك على هذا الجهاز</p></div><button class="btn soft small" data-go="settings">ضبط الموقع</button></div>
      <div class="full-prayer-strip" id="prayer-strip"></div>
      <div class="section-title"><div><h2>الاختصارات</h2><p>كل ما تحتاجينه في موضع واحد</p></div></div>
      <div class="shortcut-grid">${[
        ["quran","۞","القرآن الكريم"],["quran","▶","القرآن المسموع"],["tafsir","۩","التفسير"],["adhkar","❀","الأذكار"],["content","دعاء","الأدعية"],
        ["hadith","❝","الأحاديث"],["qibla","تقويم","تقويم الصلوات"],["qibla","◈","اتجاه القبلة"],["quran","ختم","ختمة القرآن"],["favorites","☆","المفضلة"]
      ].map(([id,ico,title])=>`<button class="shortcut" data-go="${id}"><span>${ico}</span><strong>${title}</strong></button>`).join("")}</div>
      <div class="home-bottom"><article class="card"><p class="eyebrow">ذِكر اليوم</p><p class="quick-dhikr">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><button class="btn small" data-go="tasbeeh">ابدئي التسبيح</button></article>
      <article class="card"><h3>مسارك مع القرآن</h3><p id="home-progress">ابدئي رحلتك من سورة الفاتحة.</p><button class="btn green small" data-go="quran">متابعة القراءة</button></article></div>`;
  }
  function quranView(){return `<div class="quran-toolbar"><div class="quran-search-wrap"><span>⌕</span><input class="field" id="surah-search" placeholder="ابحث عن سورة أو آية..."></div><div class="quran-quick-tools"><button data-go="tafsir">التراجم</button><button data-go="tafsir">كتب التفسير</button><button data-go="tafsir">معاني الكلمات</button><button data-go="quran">التجويد</button></div></div>
    <div class="quran-tabs"><button class="active" data-quran-tab="surahs">السور</button><button data-quran-tab="parts">الأجزاء</button><button data-quran-tab="hizb">الأحزاب</button><button class="page-jump" id="jump-page-button">الانتقال إلى صفحة</button></div>
    <div class="quran-filters"><button class="active" data-surah-filter="all">الكل</button><button data-surah-filter="meccan">مكية</button><button data-surah-filter="medinan">مدنية</button><button data-surah-filter="saved">محفوظاتي</button></div>
    <article class="continue-reading"><div><p>تابع قراءتك</p><strong id="continue-surah">سورة الفاتحة</strong><small id="continue-location">الصفحة ١ · الجزء ١</small></div><button class="btn" id="continue-reading-button">متابعة</button></article>
    <div class="quran-page-tools"><span id="quran-list-title">فهرس السور</span><div><label>صفحة</label><input id="quran-page-input" type="number" min="1" max="604" value="1"><button id="quran-page-go">انتقال</button></div></div>
    <div class="surah-grid" id="surah-grid"></div><div class="quran-reader" id="quran-reader"></div>`;}
  function adhkarView(){return `<div class="adhkar-toolbar"><div class="adhkar-search-wrap"><span>⌕</span><input class="field" id="adhkar-search" placeholder="ابحث عن ذكر أو دعاء..."></div></div>
    <section class="adhkar-section"><div class="adhkar-section-title"><div><p class="eyebrow">وردك اليومي</p><h1 class="page-title">الورد اليومي</h1></div></div><div class="daily-adhkar-grid" id="daily-adhkar-grid"></div></section>
    <section class="adhkar-section"><div class="adhkar-section-title"><div><p class="eyebrow">في كل وقت ومقام</p><h1 class="page-title">أذكار الأحوال والمناسبات</h1></div></div><div class="adhkar-category-grid" id="adhkar-category-grid"></div></section>
    <div class="dhikr-reader" id="dhikr-reader"></div>`;}
  function tasbeehView(){return `<div class="tasbeeh-shell"><div class="tasbeeh-dhikr" id="tasbeeh-dhikr">سُبْحَانَ اللَّهِ</div><div class="tasbeeh-beads" id="tasbeeh-beads"><div class="beads-ring" id="beads-ring"></div><button class="tasbeeh-core" id="counter-button" aria-label="انقر للتسبيح"><strong id="counter-today">0</strong><span id="tasbeeh-target-label">من 33</span><small>انقر في أي مكان للتسبيح</small></button></div><div class="tasbeeh-presets"><button data-tasbeeh="سُبْحَانَ اللَّهِ" data-target="33" class="active">سُبْحَانَ اللَّهِ <b>33</b></button><button data-tasbeeh="الْحَمْدُ لِلَّهِ" data-target="33">الْحَمْدُ لِلَّهِ <b>33</b></button><button data-tasbeeh="اللَّهُ أَكْبَرُ" data-target="34">اللَّهُ أَكْبَرُ <b>34</b></button></div><div class="tasbeeh-controls"><button id="counter-reset"><span>↻</span><small>إعادة</small></button><button id="tasbeeh-history"><span>◷</span><small>سجلي</small></button><button id="tasbeeh-custom"><span>＋</span><small>هدف</small></button></div><p class="tasbeeh-total">الإجمالي الكلي: <b id="counter-total">0</b></p></div>`;}
  function qiblaView(){return `<div class="page-head"><div><p class="eyebrow">إلى البيت الحرام</p><h1 class="page-title">اتجاه القبلة</h1></div></div><article class="card" style="text-align:center"><p id="qibla-status">فعّلي موقعك لحساب اتجاه القبلة من الشمال الجغرافي.</p><div class="compass"><div class="compass-arrow" id="qibla-arrow">↑</div></div><p id="qibla-degree">الاتجاه إلى الكعبة</p><button class="btn" id="find-qibla">تحديد موقعي</button><p><small>يُحسب الاتجاه فلكيًا من موقعك إلى الكعبة المشرفة.</small></p></article>`;}
  function hadithView(){return `<div class="page-head"><div><p class="eyebrow">من هدي النبي ﷺ</p><h1 class="page-title">الأحاديث الشريفة</h1></div></div><div class="list">${HADITH.map(([text,source])=>`<article class="list-item"><p>«${text}»</p><small>${source}</small><button class="btn soft small bookmark-text" data-text="${safe(text)}" data-source="${safe(source)}">حفظ في المفضلة ☆</button></article>`).join("")}</div><p><small>يرجى الرجوع للمصدر المعتمد عند التحقق من التخريج.</small></p>`;}
  function tafsirView(){return `<div class="page-head"><div><p class="eyebrow">تدبّر وفهم</p><h1 class="page-title">تفسير القرآن</h1></div><select class="select" id="tafsir-surah">${SURAHS.map((name,i)=>`<option value="${i+1}">${name}</option>`).join("")}</select></div><div class="list" id="tafsir-list"><article class="list-item"><p>اختاري سورة لعرض التفسير الميسّر للآيات.</p><small>يتم جلب النص من خدمة القرآن عند الاتصال بالإنترنت.</small></article></div>`;}
  function contentView(){return `<div class="page-head"><div><p class="eyebrow">زاد يومك</p><h1 class="page-title">محتوى ديني متنوع</h1></div></div><div class="quick-grid">${[
    ["دعاء","اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى","صحيح مسلم"],
    ["استغفار","رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ","من الأذكار النبوية"],
    ["تذكير","القليل الدائم خير من الكثير المنقطع.","ابدئي بما تستطيعين"],
    ["نية اليوم","اجعلي لك خبيئة من عمل صالح لا يعلمها إلا الله.","لحظات مع النفس"]
  ].map(([title,text,source])=>`<article class="card"><p class="eyebrow">${title}</p><p class="quick-dhikr">${text}</p><small>${source}</small></article>`).join("")}</div>`;}
  function favoritesView(){return `<div class="page-head"><div><p class="eyebrow">ما اخترتِ الاحتفاظ به</p><h1 class="page-title">المحفوظات</h1></div></div><div class="list" id="favorites-list"></div>`;}
  function settingsView(){return `<div class="page-head"><div><p class="eyebrow">مساحتك الخاصة</p><h1 class="page-title">الإعدادات</h1></div></div><div class="settings-grid">
    <label class="setting"><span>المظهر<small>فاتح أو داكن أو حسب الجهاز</small></span><select class="select" id="theme-setting"><option value="light">فاتح</option><option value="dark">داكن</option><option value="system">حسب النظام</option></select></label>
    <label class="setting"><span>تذكير بالذكر<small>أثناء بقاء التطبيق مفتوحًا</small></span><input class="switch" type="checkbox" id="setting-reminders"></label>
    <label class="setting"><span>تكرار التذكير<small>الفترة بين تنبيهات الذكر</small></span><select class="select" id="reminder-frequency"><option value="30">كل ٣٠ دقيقة</option><option value="60">كل ساعة</option><option value="120">كل ساعتين</option></select></label>
    <label class="setting"><span>تذكير قبل الصلاة<small>قبل الموعد بعشر دقائق</small></span><input class="switch" type="checkbox" id="setting-before"></label>
    <label class="setting"><span>تنبيه عند دخول الوقت<small>إشعار داخل المتصفح</small></span><input class="switch" type="checkbox" id="setting-adhan"></label>
    <div class="setting"><span>مواقيت الصلاة<small>موقعك يحدد المواقيت التقريبية</small></span><button class="btn soft small" id="get-times">تحديد الموقع</button></div>
    <div class="setting"><span>الحساب<small>بيانات هذا الجهاز فقط · لا توجد مزامنة سحابية</small></span><button class="btn soft small" id="edit-profile">تعديل الاسم</button></div>
    <div class="setting"><span>تصدير بياناتك<small>احفظي نسخة احتياطية من بيانات هذا الجهاز</small></span><button class="btn soft small" id="export-data">تصدير</button></div>
    <div class="setting"><span>تثبيت لُطْف<small>إضافة التطبيق إلى الشاشة الرئيسية</small></span><button class="btn soft small" id="install-app">تثبيت</button></div>
  </div><p style="color:var(--muted);font-size:12px;margin-top:18px">التنبيهات تعمل ما دام التطبيق مفتوحًا في هذا المتصفح. لا يمكن للمتصفح تشغيل الأذان في الخلفية بعد إغلاق التطبيق.</p>`;}

  document.body.innerHTML=appMarkup();
  function renderGreeting(){
    const name=state.profile?.name || "ضيفتنا";
    $("#greeting").innerHTML=`السلام عليكم، ${safe(name)}<small>${new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date())} · لُطْف</small>`;
    $("#profileButton").textContent=Array.from(name)[0]||"ل";
  }
  function renderPrayers(){
    const completed=state.prayers[today()]||{};
    const icons={Fajr:"☾",Sunrise:"☀",Dhuhr:"◉",Asr:"◌",Maghrib:"◒",Isha:"✦"};
    $("#prayer-strip").innerHTML=PRAYERS.map(p=>`<article class="prayer-tile"><div class="prayer-icon">${icons[p.key]||"۞"}</div><div class="prayer-top">${p.name}</div><strong>${state.times[p.key]?safe(formatClock(state.times[p.key])):"--:--"}</strong><label><input type="checkbox" data-prayer="${p.key}" ${completed[p.key]?"checked":""}> صلّيت</label></article>`).join("");
    updateNextPrayer();
  }
  function formatClock(value){
    const raw=String(value).split(" ")[0];const [h,m]=raw.split(":").map(Number);
    if(!Number.isFinite(h)||!Number.isFinite(m))return value;
    return `${String(h%12||12).padStart(2,"0")}:${String(m).padStart(2,"0")} ${h>=12?"م":"ص"}`;
  }
  function updateNextPrayer(){
    const now=new Date();
    const five=PRAYERS.filter(p=>p.key!=="Sunrise");
    let next=null,previous=null;
    for(let i=0;i<five.length;i++){
      const p=five[i],time=state.times[p.key];
      if(!time)continue;
      const [h,m]=time.split(":").map(Number),target=new Date(now);
      target.setHours(h,m,0,0);
      if(target>now){next={prayer:p,target};break;}
      previous={prayer:p,target};
    }
    if(!next){const p=five[0],time=state.times[p.key];if(time){const [h,m]=time.split(":").map(Number);const target=new Date(now);target.setDate(target.getDate()+1);target.setHours(h,m,0,0);next={prayer:p,target};}}
    if(!next||!$("#next-prayer-card"))return;
    const name=$("#next-prayer-name"),time=$("#next-prayer-time"),count=$("#next-prayer-countdown"),city=$("#next-prayer-city"),ring=$("#next-prayer-ring"),percent=$("#next-prayer-percent");
    name.textContent=next.prayer.name;
    time.textContent=formatClock(`${String(next.target.getHours()).padStart(2,"0")}:${String(next.target.getMinutes()).padStart(2,"0")}`);
    city.textContent=state.location?"موقعك الحالي":"القاهرة، مصر";
    const diff=Math.max(0,next.target-now),hours=Math.floor(diff/3600000),minutes=Math.floor((diff%3600000)/60000),seconds=Math.floor((diff%60000)/1000);
    count.textContent=`بعد ${hours?hours+" ساعة و ":""}${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
    let elapsed=0;
    if(previous){elapsed=Math.max(0,now-previous.target)/(next.target-previous.target)}
    const value=Math.round(Math.max(0,Math.min(1,elapsed))*100);
    percent.textContent=value+"%";
    ring.style.setProperty("--prayer-progress",`${value*3.6}deg`);
  }
  function renderSurahs(filter=""){
    const activeFilter=$("#surah-filter")?.value||document.querySelector(".quran-filters .active")?.dataset.surahFilter||"all";
    const query=filter.trim().toLocaleLowerCase("ar");
    const medinan=new Set([2,3,4,5,8,9,24,33,60,62,63,76,98,110]);
    const matches=SURAHS.map((name,i)=>({name,i,nameIndex:i+1,type:medinan.has(i+1)?"مدنية":"مكية",ayahCount:SURAH_AYAH_COUNTS[i],page:Math.max(1,Math.round((i*604)/114)+1)})).filter(s=>{
      if(query&&!`${s.name} ${s.nameIndex}`.includes(query))return false;
      if(activeFilter==="meccan"&&s.type!=="مكية")return false;
      if(activeFilter==="medinan"&&s.type!=="مدنية")return false;
      if(activeFilter==="saved"&&!state.bookmarks.some(b=>String(b.source||"").includes(s.name)))return false;
      return true;
    });
    $("#surah-grid").innerHTML=matches.map(s=>`<button class="surah mushaf-surah-card" data-surah="${s.nameIndex}"><span class="surah-gem">${s.nameIndex}</span><span class="surah-main"><strong>${s.name}</strong><small>${s.type} · ${s.ayahCount} آية</small></span><span class="surah-page">ص ${s.page}</span></button>`).join("")||"<p>لا توجد نتائج مطابقة.</p>";
  }
  function renderAdhkar(){
    const dhikrGrid=$("#dhikr-grid");
    if(!dhikrGrid)return;
    const query=($("#adhkar-search")?.value||"").trim();
    let items=ADHKAR[selectedCategory]||[];
    let queryItems=[];
    if(query){
      Object.entries(ADHKAR).forEach(([category,entries])=>{
        entries.forEach(entry=>{
          if(category.includes(query)||entry[0].includes(query)||entry[1].includes(query))queryItems.push(entry);
        });
      });
      items=queryItems;
    }
    $("#dhikr-grid").innerHTML=items.map(([text,count],i)=>{
      const key=`${today()}-${selectedCategory}-${i}`,done=state.dhikrCounts[key]||0;
      const arabic=(count.match(/[٠-٩]+/)||[])[0];
      const latin=(count.match(/\d+/)||[])[0];
      let total=1;
      if(arabic)total=Number(arabic.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));
      else if(latin)total=Number(latin);
      const remaining=Math.max(total-done,0);
      const progress=total>0?Math.min(done/total,1)*360:360;
      const label=done>=total?"✓":remaining;
      return `<article class="card dhikr-card"><p class="dhikr-text">${text}</p><div class="dhikr-count-row"><small>${count}</small><button class="dhikr-count-circle ${done>=total?"done":""}" data-key="${key}" data-total="${total}" aria-label="تكرار الذكر، المتبقي ${remaining}" style="--dhikr-progress:${progress}deg"><span>${label}</span></button></div></article>`;
    }).join("");
  }
  function renderAdhkarCollections(){
    const daily=[
      ["أذكار الصباح","بعد الاستيقاظ","☀","أذكار الصباح"],
      ["أذكار المساء","بعد العصر","☾","أذكار المساء"],
      ["أذكار النوم","قبل النوم","☁","النوم"],
      ["أذكار الاستيقاظ","عند الفجر","✦","الاستيقاظ"],
      ["أذكار بعد الصلاة","بعد كل صلاة","۞","بعد الصلاة"]
    ];
    const grid=$("#daily-adhkar-grid");
    if(grid)grid.innerHTML=daily.map(([title,time,icon,category])=>{
      const count=(ADHKAR[category]||[]).length;
      return `<button class="daily-adhkar-card" data-open-dhikr-category="${category}"><span class="daily-adhkar-icon">${icon}</span><span><strong>${title}</strong><small>${count} أذكار · ${time}</small></span><b>‹</b></button>`;
    }).join("");
    const categoryGrid=$("#adhkar-category-grid");
    if(categoryGrid){
      const categories=["الكرب والهم والحزن","المرض والشفاء","السفر","الطعام والشراب","الوضوء والمسجد","الأمطار والرياح","عند سماع الأذان","المناسبات والأدعية العامة"];
      categoryGrid.innerHTML=categories.map((category,i)=>`<button class="adhkar-category-card" data-open-dhikr-category="${category}"><span>${["☁","♡","↗","☕","۞","☂","◉","✧"][i]}</span><strong>${category}</strong><small>${(ADHKAR[category]||[]).length} أذكار</small></button>`).join("");
    }
  }
  function openDhikrCategory(category){
    selectedCategory=category;
    dhikrReaderIndex=0;
    dhikrReaderCount=state.dhikrCounts[dhikrReaderKey()]||0;
    renderDhikrReaderOne();
  }
  function dhikrReaderKey(){
    return `${today()}-${selectedCategory}-${dhikrReaderIndex}`;
  }
  function dhikrTarget(source){
    const arabic=(source.match(/[٠-٩]+/)||[])[0];
    const latin=(source.match(/\d+/)||[])[0];
    if(arabic)return Number(arabic.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));
    if(latin)return Number(latin);
    return 1;
  }
  function triggerVibrate(isComplete=false){
    if(typeof navigator!=="undefined"&&typeof navigator.vibrate==="function"){
      navigator.vibrate(isComplete?[60,40,80]:35);
    }
  }
  function renderDhikrReaderOne(){
    const reader=$("#dhikr-reader");
    if(!reader)return;
    const items=ADHKAR[selectedCategory]||[];
    if(dhikrReaderIndex>=items.length){
      reader.innerHTML=`<div class="dhikr-reader-shell dhikr-complete"><div class="dhikr-reader-header"><button id="close-dhikr-reader">×</button><strong>${selectedCategory}</strong><span>اكتمل الورد</span></div><div class="dhikr-progress"><i style="width:100%"></i></div><div><span class="complete-mark">✓</span><h2>تقبّل الله منكِ</h2><p>أتممتِ أذكار هذا القسم.</p><button class="btn" id="close-completed-dhikr">إنهاء</button></div></div>`;
      reader.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }
    if(!items.length)return;
    const [text,source]=items[dhikrReaderIndex];
    const target=dhikrTarget(source);
    dhikrReaderCount=state.dhikrCounts[dhikrReaderKey()]||0;
    const done=dhikrReaderCount>=target;
    reader.innerHTML=`<div class="dhikr-reader-shell"><div class="dhikr-reader-header"><button id="close-dhikr-reader">×</button><strong>${selectedCategory}</strong><span>الذكر ${dhikrReaderIndex+1} من ${items.length}</span></div><div class="dhikr-progress"><i style="width:${((dhikrReaderIndex+(done?1:0))/items.length)*100}%"></i></div><article class="dhikr-reader-card"><button class="dhikr-favorite" id="favorite-dhikr" aria-label="إضافة للمفضلة">♡</button><p>${text}</p><small>${source}</small></article><div class="dhikr-reader-controls"><button id="previous-dhikr" ${dhikrReaderIndex===0?"disabled":""}>‹</button><button class="dhikr-big-count ${done?"done":""}" id="dhikr-reader-count" data-target="${target}" ${done?"disabled":""}><span id="dhikr-reader-number">${Math.min(dhikrReaderCount,target)} / ${target}</span><small>${done?"تمّ":"انقر للعد"}</small></button><button id="next-dhikr" ${dhikrReaderIndex===items.length-1?"disabled":""}>›</button></div></div>`;
    reader.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function renderBeads(){
    const ring=$("#beads-ring");
    if(!ring)return;
    ring.innerHTML=Array.from({length:33},(_,i)=>`<i style="--bead-angle:${i*(360/33)}deg;--bead-index:${i}"></i>`).join("");
  }
  function renderCounters(){
    if($("#counter-today"))$("#counter-today").textContent=state.tasbeeh.today;
    if($("#counter-total"))$("#counter-total").textContent=state.tasbeeh.total;
    if($("#tasbeeh-target-label"))$("#tasbeeh-target-label").textContent=`من ${state.tasbeehTarget||33}`;
    if($("#tasbeeh-dhikr"))$("#tasbeeh-dhikr").textContent=state.tasbeehPhrase||"سُبْحَانَ اللَّهِ";
  }
  function renderProgress(){
    const entries=Object.entries(state.progress).filter(([,v])=>v?.ayah);
    $("#home-progress").textContent=entries.length?`آخر موضع حفظ: سورة ${SURAHS[Number(entries.at(-1)[0])-1]} · الآية ${entries.at(-1)[1].ayah}`:"ابدئي رحلتك من سورة الفاتحة.";
  }
  function renderSettings(){
    $("#theme-setting").value=state.theme;
    $("#setting-reminders").checked=!!state.settings.reminders;
    $("#setting-before").checked=!!state.settings.beforePrayer;
    $("#setting-adhan").checked=!!state.settings.adhan;
    $("#reminder-frequency").value=String(state.settings.reminderMinutes||60);
    applyTheme();
  }
  function renderFavorites(){
    const list=$("#favorites-list");
    if(!state.bookmarks.length){list.innerHTML='<article class="list-item">لا توجد محفوظات بعد. احفظي آية أو ذكرًا ليظهر هنا.</article>';return;}
    list.innerHTML=state.bookmarks.map((item,index)=>`<article class="list-item"><p>${safe(item.text)}</p><small>${safe(item.source||"محفوظ")}</small><button class="btn soft small remove-bookmark" data-index="${index}">إزالة</button></article>`).join("");
  }
  function showView(name){
    $$(".view").forEach(el=>el.classList.toggle("active",el.id===`view-${name}`));
    $$("[data-go]").forEach(el=>el.classList.toggle("active",el.dataset.go===name));
    if(name==="favorites")renderFavorites();
    if(name==="quran")renderSurahs($("#surah-search").value);
    if(name==="adhkar")renderAdhkarCollections();
    if(name==="tasbeeh"){renderBeads();renderCounters();}
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function applyTheme(){
    const dark=state.theme==="dark"||(state.theme==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);
    document.body.classList.toggle("dark-mode",dark);
  }
  function showAuth(edit=false){
    const root=$("#overlay-root");
    root.innerHTML=`<div class="overlay"><form class="dialog" id="profile-form"><h2>لُطْف</h2><p>${edit?"عدّلي اسمك":"أهلًا بكِ، لنبدأ برفق"}<br><small>ملف محلي على هذا الجهاز، بلا مزامنة خارجية.</small></p><input class="field" name="name" maxlength="40" required placeholder="اكتبي اسمك" value="${safe(state.profile?.name||"")}"><div class="row" style="justify-content:center"><button class="btn" type="submit">${edit?"حفظ الاسم":"دخول"}</button>${edit?"":'<button class="btn soft" type="button" id="guest-button">استكشاف كضيفة</button>'}</div></form></div>`;
    $("#profile-form").addEventListener("submit",event=>{event.preventDefault();const name=new FormData(event.currentTarget).get("name").trim();if(!name)return;state.profile={name};persist();renderGreeting();root.innerHTML="";});
    $("#guest-button")?.addEventListener("click",()=>{state.profile={name:"ضيفة"};persist();renderGreeting();root.innerHTML="";});
  }
  function openSurah(number){
    selectedSurah=Number(number);const reader=$("#quran-reader");
    const page=Math.max(1,Math.round(((selectedSurah-1)*604)/114)+1);
    const juz=Math.max(1,Math.ceil(page/20));
    reader.innerHTML=`<article class="card quran-reader-card"><div class="mushaf-page-header"><button id="close-quran-reader">×</button><span>الجزء ${juz}</span><strong>${SURAHS[selectedSurah-1]}</strong><small>الصفحة ${page}</small></div><div class="quran-tools"><div><p class="eyebrow">تلاوة وتدبّر</p><h2 class="page-title">${SURAHS[selectedSurah-1]}</h2></div><div class="row"><select class="select" id="reciter"><option value="ar.alafasy">مشاري العفاسي</option><option value="ar.abdurrahmaansudais">عبدالرحمن السديس</option></select><select class="select" id="repeat-count" aria-label="تكرار الآية"><option value="1">تكرار مرة</option><option value="3">تكرار ٣ مرات</option><option value="5">تكرار ٥ مرات</option></select><button class="btn soft small" id="memorize-toggle">وضع التسميع</button><button class="btn soft small" id="bookmark-progress">حفظ التقدم</button></div></div><audio class="audio-player" id="quran-audio" controls></audio><p id="quran-status" style="color:var(--muted)">جارٍ تحميل السورة…</p><div class="mushaf-page-frame"><div class="quran-ornament"></div><div class="ayah-list" id="ayah-list"></div></div><div class="row"><button class="btn" id="start-recitation">ابدئي التسميع بالصوت</button><button class="btn soft" id="stop-recitation">إيقاف</button></div><div class="mushaf-bottom-nav"><button id="mushaf-prev">›<small>السابق</small></button><div><strong>صفحة ${page} من 604</strong><i><b style="width:${(page/604)*100}%"></b></i></div><button id="mushaf-next"><small>التالي</small>‹</button></div><small id="speech-help">التعرّف الصوتي يعتمد على دعم المتصفح والاتصال، وقد يخطئ في التشكيل أو النطق.</small></article>`;
    reader.scrollIntoView({behavior:"smooth",block:"start"});loadSurah();
  }
  async function loadSurah(){
    const status=$("#quran-status");const list=$("#ayah-list");
    try{
      const response=await fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/ar.alafasy`);
      if(!response.ok)throw new Error(`تعذر تحميل السورة (${response.status})`);
      const payload=await response.json();if(payload.code!==200||!payload.data?.ayahs)throw new Error("استجابة غير متوقعة من خدمة القرآن");
      ayahs=payload.data.ayahs;
      const progress=state.progress[selectedSurah]?.ayah||0;
      list.innerHTML=ayahs.map((ayah,i)=>`<div class="ayah" data-ayah-index="${i}"><span class="ayah-text">${ayah.text.split(/\s+/).map((word,wordIndex)=>`<span class="ayah-word" data-word-index="${wordIndex}">${safe(word)} </span>`).join("")}</span><span class="ayah-actions"><button title="حفظ الآية" data-bookmark-ayah="${i}">☆</button><button title="استمع للآية" data-play-ayah="${i}">▶</button></span><small>۞ ${ayah.numberInSurah}</small></div>`).join("");
      status.textContent=`${payload.data.name} · ${ayahs.length} آية`;
      if(progress>0)notify(`آخر تقدم محفوظ: الآية ${progress}`);
      setUpAudio();
    }catch(error){
      if(selectedSurah===1){
        ayahs=OFFLINE_FATIHA.map((text,index)=>({text,number:index+1,numberInSurah:index+1}));
        list.innerHTML=ayahs.map((ayah,i)=>`<div class="ayah" data-ayah-index="${i}"><span class="ayah-text">${ayah.text.split(/\s+/).map((word,wordIndex)=>`<span class="ayah-word" data-word-index="${wordIndex}">${safe(word)} </span>`).join("")}</span><span class="ayah-actions"><button title="حفظ الآية" data-bookmark-ayah="${i}">☆</button><button title="استمع للآية" data-play-ayah="${i}">▶</button></span><small>۞ ${ayah.numberInSurah}</small></div>`).join("");
        status.textContent="سورة الفاتحة متاحة دون اتصال. بقية السور والتلاوة تحتاج إلى اتصال بالإنترنت.";
      }else status.textContent="تعذر تحميل نص السورة. تحققي من اتصال الإنترنت ثم أعيدي المحاولة.";
    }
  }
  function setUpAudio(startAt=0){
    const player=$("#quran-audio");if(!player||!ayahs.length)return;
    const edition=$("#reciter")?.value||"ar.alafasy";
    const assign=(index,autoplay=false)=>{if(index>=ayahs.length)return;player.src=`https://cdn.islamic.network/quran/audio/128/${edition}/${ayahs[index].number}.mp3`;if(autoplay)player.play().catch(()=>notify("تعذر تشغيل التلاوة."));};
    const repeatSelect=$("#repeat-count");
    repeatRemaining=Number(repeatSelect?.value||1);
    player.onended=()=>{
      const current=ayahs.findIndex(a=>String(a.number)===player.src.split("/").at(-1).replace(".mp3",""));
      if(repeatRemaining>1){repeatRemaining--;assign(current,true);return;}
      repeatRemaining=Number(repeatSelect?.value||1);
      if(current>=0&&current+1<ayahs.length)assign(current+1,true);
    };
    assign(startAt);quranAudio=player;
  }
  function normalizeArabic(text){return text.normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/[^\u0621-\u064A\s]/g," ").replace(/\s+/g," ").trim();}
  function startSpeech(){
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Speech){notify("التسميع الصوتي غير مدعوم في هذا المتصفح. جرّبي Chrome.");return;}
    recognition=new Speech();recognition.lang="ar-SA";recognition.continuous=true;recognition.interimResults=false;
    let expected=(state.progress[selectedSurah]?.ayah||0)+1;
    if(expected>ayahs.length){notify("لقد أتممتِ هذه السورة بالفعل.");return;}
    let expectedWord=0;
    $$(".ayah",$("#ayah-list")).forEach((el,i)=>{
      const current=i===expected-1;
      el.classList.toggle("hidden",i>=expected);
      if(current){el.classList.remove("hidden");$$(".ayah-word",el).forEach(word=>word.classList.add("word-hidden"));}
    });
    recognition.onresult=event=>{
      const spoken=normalizeArabic(event.results[event.results.length-1][0].transcript).split(" ").filter(Boolean);
      let target=normalizeArabic(ayahs[expected-1]?.text||"").split(" ").filter(Boolean);
      if(!target.length||!spoken.length)return;
      for(const token of spoken){
        if(token!==target[expectedWord]){
          recognition.stop();notify(`توقّف التسميع عند الآية ${expected}. راجعي الكلمة وحاولي مجددًا.`);return;
        }
        const currentAyah=$(`[data-ayah-index="${expected-1}"]`);
        $(`[data-word-index="${expectedWord}"]`,currentAyah)?.classList.remove("word-hidden");
        expectedWord++;
        if(expectedWord===target.length){
          state.progress[selectedSurah]={ayah:expected};persist();expected++;expectedWord=0;
          if(expected>ayahs.length){recognition.stop();notify("أحسنتِ! أتممتِ السورة.");return;}
          target=normalizeArabic(ayahs[expected-1]?.text||"").split(" ").filter(Boolean);
          const next=$(`[data-ayah-index="${expected-1}"]`);
          next?.classList.remove("hidden");
          $$(".ayah-word",next).forEach(word=>word.classList.add("word-hidden"));
        }
      }
    };
    recognition.onerror=()=>notify("تعذر التقاط الصوت. تحققي من إذن الميكروفون.");
    recognition.start();notify("ابدئي التلاوة بوضوح. سيكشف التطبيق الآية بعد مطابقتها.");
  }
  async function getPrayerTimes(){
    if(!navigator.geolocation){notify("الموقع الجغرافي غير متاح في هذا المتصفح.");return;}
    notify("بانتظار إذن الموقع…");
    navigator.geolocation.getCurrentPosition(async position=>{
      try{
        const {latitude,longitude}=position.coords;
        const res=await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=5`);
        if(!res.ok)throw new Error("تعذر جلب مواقيت الصلاة.");
        const data=await res.json();if(data.code!==200)throw new Error("لم تصل مواقيت صالحة.");
        state.times=Object.fromEntries(PRAYERS.map(p=>[p.key,data.data.timings[p.key]]));
        state.location={latitude,longitude};persist();renderPrayers();notify("تم تحديث مواقيت الصلاة حسب موقعك.");
      }catch(error){notify(error.message);}
    },()=>notify("لم يُسمح بالوصول للموقع. راجعي إعدادات المتصفح."),{enableHighAccuracy:false,timeout:10000});
  }
  function bearingToKaaba(latitude,longitude){
    const kaabaLat=21.4225*Math.PI/180,kaabaLon=39.8262*Math.PI/180,lat=latitude*Math.PI/180,lon=longitude*Math.PI/180;
    const y=Math.sin(kaabaLon-lon),x=Math.cos(lat)*Math.tan(kaabaLat)-Math.sin(lat)*Math.cos(kaabaLon-lon);
    return (Math.atan2(y,x)*180/Math.PI+360)%360;
  }
  function locateQibla(){
    if(!navigator.geolocation){notify("الموقع الجغرافي غير مدعوم.");return;}
    navigator.geolocation.getCurrentPosition(pos=>{
      const bearing=bearingToKaaba(pos.coords.latitude,pos.coords.longitude);
      $("#qibla-arrow").style.transform=`rotate(${bearing}deg)`;
      $("#qibla-degree").textContent=`اتجهي بزاوية ${Math.round(bearing)}° من الشمال`;
      $("#qibla-status").textContent=`موقع تقريبي: ${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`;
      state.location={latitude:pos.coords.latitude,longitude:pos.coords.longitude};persist();
    },()=>notify("تعذر تحديد الموقع. اسمحي بالوصول للموقع وحاولي مجددًا."));
  }
  async function loadTafsir(number){
    const list=$("#tafsir-list");list.innerHTML="<article class='list-item'>جارٍ تحميل التفسير…</article>";
    try{
      const res=await fetch(`https://api.alquran.cloud/v1/surah/${number}/ar.muyassar`);if(!res.ok)throw new Error();
      const data=await res.json();if(data.code!==200)throw new Error();
      list.innerHTML=data.data.ayahs.map((ayah,i)=>`<article class="list-item"><p>${safe(ayah.text)}</p><small>${SURAHS[number-1]} · الآية ${i+1} · التفسير الميسّر</small></article>`).join("");
    }catch{list.innerHTML="<article class='list-item'>لم نتمكن من تحميل التفسير الآن. تحققي من اتصال الإنترنت.</article>";}
  }
  function saveBookmark(text,source){
    if(state.bookmarks.some(item=>item.text===text)){notify("هذا العنصر محفوظ بالفعل.");return;}
    state.bookmarks.push({text,source});persist();notify("تمت الإضافة إلى المحفوظات.");
  }
  function askNotifications(){
    if(!("Notification" in window)){notify("الإشعارات غير مدعومة في هذا المتصفح.");return Promise.resolve(false);}
    if(Notification.permission==="granted")return Promise.resolve(true);
    return Notification.requestPermission().then(permission=>permission==="granted");
  }
  async function installApp(){
    if(deferredInstallPrompt){
      deferredInstallPrompt.prompt();
      const choice=await deferredInstallPrompt.userChoice;
      deferredInstallPrompt=null;
      if(choice.outcome==="accepted")notify("جارٍ تثبيت لُطْف على جهازك.");
      return;
    }
    const isApple=/iphone|ipad|ipod/i.test(navigator.userAgent);
    notify(isApple?"في Safari اضغطي مشاركة ثم «إضافة إلى الشاشة الرئيسية».":"من قائمة المتصفح اختاري «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».");
  }
  function sendReminder(title,body){if(Notification.permission==="granted")new Notification(title,{body,tag:"lutf-reminder"});else notify(body);}
  function checkSchedules(){
    const now=new Date(),current=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    if(state.settings.reminders&&Date.now()-(state.settings.lastReminderAt||0)>=(Number(state.settings.reminderMinutes||60)*60000)){
      sendReminder("لُطْف · لحظة ذكر","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ");
      state.settings.lastReminderAt=Date.now();persist();
    }
    if(state.settings.beforePrayer||state.settings.adhan){
      PRAYERS.forEach(p=>{
        if(!state.times[p.key])return;
        const time=state.times[p.key].slice(0,5),[h,m]=time.split(":").map(Number);
        const prayerDate=new Date();prayerDate.setHours(h,m,0,0);
        const delta=Math.round((prayerDate-now)/60000);
        const key=`${today()}-${p.key}-pre`;
        if(state.settings.beforePrayer&&delta===10&&!sessionStorage.getItem(key)){sendReminder("لُطْف · تذكير بالصلاة",`باقي ١٠ دقائق على صلاة ${p.name}`);sessionStorage.setItem(key,"1");}
        const atKey=`${today()}-${p.key}-at`;
        if(state.settings.adhan&&delta===0&&!sessionStorage.getItem(atKey)){sendReminder("حان وقت الصلاة",`حان الآن وقت صلاة ${p.name}`);sessionStorage.setItem(atKey,"1");}
      });
    }
  }
  function setupEvents(){
    document.addEventListener("click",event=>{
      const go=event.target.closest("[data-go]");if(go){showView(go.dataset.go);return;}
      const surahFilter=event.target.closest("[data-surah-filter]");
      if(surahFilter){$$(".quran-filters button").forEach(b=>b.classList.toggle("active",b===surahFilter));renderSurahs($("#surah-search")?.value||"");return;}
      const quranTab=event.target.closest("[data-quran-tab]");
      if(quranTab){$$(".quran-tabs [data-quran-tab]").forEach(b=>b.classList.toggle("active",b===quranTab));$("#quran-list-title").textContent=quranTab.textContent==="السور"?"فهرس السور":quranTab.textContent==="الأجزاء"?"اختيار الجزء":"اختيار الحزب";return;}
      const openDhikr=event.target.closest("[data-open-dhikr-category]");
      if(openDhikr){openDhikrCategory(openDhikr.dataset.openDhikrCategory);return;}
      if(event.target.closest("#close-dhikr-reader")||event.target.closest("#close-completed-dhikr")){$("#dhikr-reader").innerHTML="";return;}
      if(event.target.closest("#previous-dhikr")){if(dhikrReaderIndex>0){dhikrReaderIndex--;dhikrReaderCount=state.dhikrCounts[dhikrReaderKey()]||0;renderDhikrReaderOne();}return;}
      if(event.target.closest("#next-dhikr")){const items=ADHKAR[selectedCategory]||[];if(dhikrReaderIndex<items.length-1){dhikrReaderIndex++;dhikrReaderCount=state.dhikrCounts[dhikrReaderKey()]||0;renderDhikrReaderOne();}return;}
      if(event.target.closest("#dhikr-reader-count")){
        const button=event.target.closest("#dhikr-reader-count");
        if(button.disabled)return;
        const target=Number(button.dataset.target||1);
        dhikrReaderCount=Math.min(dhikrReaderCount+1,target);
        state.dhikrCounts[dhikrReaderKey()]=dhikrReaderCount;
        persist();
        const done=dhikrReaderCount>=target;
        triggerVibrate(done);
        $("#dhikr-reader-number").textContent=`${dhikrReaderCount} / ${target}`;
        if(done){
          button.disabled=true;
          button.classList.add("done");
          button.querySelector("small").textContent="تمّ";
          setTimeout(()=>{
            dhikrReaderIndex++;
            dhikrReaderCount=state.dhikrCounts[dhikrReaderKey()]||0;
            renderDhikrReaderOne();
          },250);
        }
        return;
      }
      if(event.target.closest("#favorite-dhikr")){
        const text=$("#dhikr-reader .dhikr-reader-card p")?.textContent;
        if(text)saveBookmark(text,selectedCategory);
        return;
      }
      const tasbeehPreset=event.target.closest("[data-tasbeeh]");
      if(tasbeehPreset){$$(".tasbeeh-presets button").forEach(b=>b.classList.remove("active"));tasbeehPreset.classList.add("active");state.tasbeehPhrase=tasbeehPreset.dataset.tasbeeh;state.tasbeehTarget=Number(tasbeehPreset.dataset.target);state.tasbeeh.today=0;persist();renderCounters();return;}
      if(event.target.closest("#jump-page-button")||event.target.closest("#quran-page-go")){
        const input=$("#quran-page-input");
        const page=Math.max(1,Math.min(604,Number(input?.value||1)));
        if(input)input.value=page;
        $("#quran-list-title").textContent=`صفحة ${page} من 604`;
        notify(`تم اختيار صفحة ${page}`);
        return;
      }
      if(event.target.closest("#continue-reading-button")){openSurah(state.progress[1]?.ayah?1:1);return;}
      if(event.target.closest("#tasbeeh-custom")){
        const target=prompt("اكتبي هدف التسبيح","33");
        const name=prompt("اكتبي الذكر المخصص","اللهم صل وسلم");
        const number=Number(target);
        if(name&&number>0){state.tasbeehPhrase=name;state.tasbeehTarget=number;state.tasbeeh.today=0;persist();renderCounters();notify("تم تعيين الذكر والهدف.");}
        return;
      }
      if(event.target.closest("#tasbeeh-history")){notify(`إجمالي تسبيحاتك: ${state.tasbeeh.total}`);return;}
      if($("#view-tasbeeh")?.classList.contains("active")&&!event.target.closest("button")){
        state.tasbeeh.today++;
        if(state.tasbeeh.today>=(state.tasbeehTarget||33))state.tasbeeh.today=0;
        state.tasbeeh.total++;
        persist();renderCounters();
        const core=$("#counter-button");core?.animate([{transform:"scale(.94)"},{transform:"scale(1)"}],{duration:180});
        return;
      }
      const surah=event.target.closest("[data-surah]");if(surah){openSurah(surah.dataset.surah);return;}
      if(event.target.closest("#close-quran-reader")){$("#quran-reader").innerHTML="";return;}
      if(event.target.closest("#mushaf-prev")){if(selectedSurah>1)openSurah(selectedSurah-1);return;}
      if(event.target.closest("#mushaf-next")){if(selectedSurah<114)openSurah(selectedSurah+1);return;}
      const category=event.target.closest("[data-category]");if(category){selectedCategory=category.dataset.category;if($("#adhkar-search"))$("#adhkar-search").value="";$$(".pill").forEach(el=>el.classList.toggle("active",el===category));renderAdhkar();return;}
      const dhikr=event.target.closest(".dhikr-count-circle");if(dhikr){const key=dhikr.dataset.key,total=Number(dhikr.dataset.total);const current=state.dhikrCounts[key]||0;state.dhikrCounts[key]=current>=total?0:current+1;persist();renderAdhkar();return;}
      const bookmark=event.target.closest("[data-bookmark-ayah]");if(bookmark){const ayah=ayahs[Number(bookmark.dataset.bookmarkAyah)];if(ayah)saveBookmark(ayah.text,`سورة ${SURAHS[selectedSurah-1]} · الآية ${ayah.numberInSurah}`);return;}
      const play=event.target.closest("[data-play-ayah]");if(play){setUpAudio(Number(play.dataset.playAyah));quranAudio?.play().catch(()=>notify("تعذر تشغيل التلاوة."));return;}
      const textBookmark=event.target.closest(".bookmark-text");if(textBookmark){saveBookmark(textBookmark.dataset.text,textBookmark.dataset.source);return;}
      const remove=event.target.closest(".remove-bookmark");if(remove){state.bookmarks.splice(Number(remove.dataset.index),1);persist();renderFavorites();return;}
      if(event.target.closest("#start-recitation")){startSpeech();return;}
      if(event.target.closest("#stop-recitation")){recognition?.stop();notify("تم إيقاف التسميع.");return;}
      if(event.target.closest("#memorize-toggle")){const button=event.target.closest("#memorize-toggle");$$(".ayah").forEach(el=>el.classList.toggle("hidden"));button.textContent=button.textContent.includes("التسميع")?"إظهار الآيات":"وضع التسميع";return;}
      if(event.target.closest("#bookmark-progress")){
        const shown=$$(".ayah").filter(el=>!el.classList.contains("hidden"));const latest=shown.at(-1);
        if(latest){state.progress[selectedSurah]={ayah:Number(latest.dataset.ayahIndex)+1};persist();renderProgress();notify("تم حفظ تقدمك.");}
        else notify("ابدئي قراءة السورة أولًا.");
        return;
      }
    });
    document.addEventListener("change",async event=>{
      if(event.target.matches("[data-prayer]")){const day=state.prayers[today()]||{};day[event.target.dataset.prayer]=event.target.checked;state.prayers[today()]=day;persist();return;}
      if(event.target.id==="surah-search")renderSurahs(event.target.value);
      if(event.target.id==="theme-setting"){state.theme=event.target.value;persist();applyTheme();}
      if(event.target.id==="reminder-frequency"){state.settings.reminderMinutes=Number(event.target.value);persist();}
      if(event.target.id==="reciter")setUpAudio();
      if(event.target.matches("#setting-reminders,#setting-before,#setting-adhan")){
        const setting={"setting-reminders":"reminders","setting-before":"beforePrayer","setting-adhan":"adhan"}[event.target.id];
        if(event.target.checked&&!await askNotifications()){event.target.checked=false;notify("لم يتم تفعيل الإشعارات.");return;}
        state.settings[setting]=event.target.checked;persist();
      }
      if(event.target.id==="tafsir-surah")loadTafsir(Number(event.target.value));
    });
    document.addEventListener("input",event=>{if(event.target.id==="surah-search")renderSurahs(event.target.value);if(event.target.id==="adhkar-search")renderAdhkar();});
    $("#counter-button").addEventListener("click",()=>{state.tasbeeh.today=state.tasbeeh.today>= (state.tasbeehTarget||33)?1:state.tasbeeh.today+1;state.tasbeeh.total++;persist();renderCounters();});
    $("#counter-reset").addEventListener("click",()=>{state.tasbeeh.today=0;persist();renderCounters();});
    $("#find-qibla").addEventListener("click",locateQibla);
    $("#get-times").addEventListener("click",getPrayerTimes);
    $("#tafsir-surah").addEventListener("change",event=>loadTafsir(Number(event.target.value)));
    $("#profileButton").addEventListener("click",()=>showAuth(true));
    $("#edit-profile").addEventListener("click",()=>showAuth(true));
    $("#export-data").addEventListener("click",()=>{
      const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");
      link.href=url;link.download=`lutf-backup-${today()}.json`;link.click();URL.revokeObjectURL(url);
    });
    $("#install-app").addEventListener("click",installApp);
    $("#skipSplash").addEventListener("click",finishSplash);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(state.theme==="system")applyTheme();});
  }
  let splashFinished=false;
  function finishSplash(){
    if(splashFinished)return;splashFinished=true;
    const splash=$("#splash");splash.classList.add("hide");setTimeout(()=>splash.remove(),750);
    if(!state.profile)showAuth();
  }
  function init(){
    renderGreeting();renderPrayers();renderSurahs();renderAdhkar();renderCounters();renderProgress();renderFavorites();renderSettings();setupEvents();
    renderAdhkarCollections();
    renderBeads();
    setInterval(updateNextPrayer,1000);
    window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstallPrompt=event;});
    window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;notify("تمت إضافة لُطْف إلى جهازك.");});
    if("serviceWorker" in navigator&&window.isSecureContext){
      navigator.serviceWorker.register("./service-worker.js").catch(error=>console.error("تعذر تسجيل عامل الخدمة:",error));
    }
    setTimeout(finishSplash,5000);
    reminderTimer=setInterval(checkSchedules,30000);
  }
  window.addEventListener("beforeunload",()=>{clearInterval(reminderTimer);recognition?.stop();});
  init();
})();
