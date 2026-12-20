(() => {
  "use strict";

  const STORE_KEY = "lutf-app-state-v1";
  const PRAYERS = [
    {key:"Fajr", name:"الفجر"},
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
  let selectedCategory="أذكار الصباح", selectedSurah=1, ayahs=[], recognition=null, quranAudio=null, reminderTimer=null, toastTimer=null, repeatRemaining=1, deferredInstallPrompt=null;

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
  function mobileButtons(){return [["home","⌂","الرئيسية"],["quran","۞","القرآن"],["adhkar","❀","الأذكار"],["tasbeeh","◉","السبحة"],["qibla","◈","القبلة"]].map(([id,ico,label])=>`<button data-go="${id}" class="${id==="home"?"active":""}"><span>${ico}</span>${label}</button>`).join("");}
  function homeView(){
    const verse=verseToday();
    return `<div class="hero"><div class="hero-copy"><p class="eyebrow">آية اليوم · ${new Intl.DateTimeFormat("ar",{dateStyle:"full"}).format(new Date())}</p><p class="verse">${verse.text}</p><p class="verse-source">${verse.source}</p></div></div>
      <div class="section-title"><div><h2>صلوات اليوم</h2><p>علّمي على صلاتك، ويُحفظ سجلّك على هذا الجهاز</p></div><button class="btn soft small" data-go="settings">ضبط المواقيت</button></div>
      <div class="prayer-strip" id="prayer-strip"></div>
      <div class="section-title"><div><h2>مساحتك الإيمانية</h2><p>خطوات بسيطة تقرّبك كل يوم</p></div></div>
      <div class="quick-grid">${[
        ["hadith","❝","حديث اليوم","من صحيح السنة"],["qibla","◈","اتجاه القبلة","اعرفي اتجاه مكة"],["adhkar","❀","أذكار سريعة","وردك في دقائق"],["tafsir","۩","تفسير القرآن","تدبّر الآيات"],["quran","۞","القرآن الكريم","تلاوة وحفظ"],["tasbeeh","◉","السبحة الإلكترونية","تسبيحك محفوظ"],["content","✧","محتوى نافع","فوائد وأدعية"],["favorites","☆","محفوظاتك","آياتك وأذكارك"]
      ].map(([id,ico,title,sub])=>`<button class="quick-link" data-go="${id}"><span class="quick-icon">${ico}</span><strong>${title}</strong><small>${sub}</small></button>`).join("")}</div>
      <div class="home-bottom"><article class="card"><p class="eyebrow">ذِكر اليوم</p><p class="quick-dhikr">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><button class="btn small" data-go="tasbeeh">ابدئي التسبيح</button></article>
      <article class="card"><h3>مسارك مع القرآن</h3><p id="home-progress">ابدئي رحلتك من سورة الفاتحة.</p><button class="btn green small" data-go="quran">متابعة القراءة</button></article></div>`;
  }
  function quranView(){return `<div class="mushaf-heading"><div class="mushaf-heading-copy"><p class="eyebrow">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p><h1 class="page-title">القرآن الكريم</h1><p>نورٌ يتلى، وسكينةٌ تسكن القلب</p></div><span class="mushaf-emblem" aria-hidden="true">۞</span></div><div class="page-head quran-index-head"><div><h2 class="section-title-text">فهرس السور</h2><p class="muted-copy">اختاري سورة لتبدئي رحلتك</p></div><input class="field" id="surah-search" placeholder="ابحثي باسم السورة"></div><div class="surah-grid" id="surah-grid"></div><div class="quran-reader" id="quran-reader"></div>`;}
  function adhkarView(){return `<div class="page-head"><div><p class="eyebrow">طمأنينة القلب</p><h1 class="page-title">الأذكار</h1></div><input class="field" id="adhkar-search" placeholder="ابحثي في الأذكار والدعاء"></div><div class="category-pills">${Object.keys(ADHKAR).map((name,i)=>`<button class="pill ${i===0?"active":""}" data-category="${safe(name)}">${safe(name)}</button>`).join("")}</div><div class="dhikr-grid" id="dhikr-grid"></div>`;}
  function tasbeehView(){return `<div class="page-head"><div><p class="eyebrow">اذكري الله</p><h1 class="page-title">السبحة الإلكترونية</h1></div></div><div class="tasbeeh-wrap"><article class="card counter-card"><p class="eyebrow">إجمالي تسبيحاتك اليوم</p><div class="counter-number" id="counter-today">0</div><button class="counter-button" id="counter-button" aria-label="سبّحي">سَبِّحي</button><p>الإجمالي الكلي: <b id="counter-total">0</b></p><div class="row" style="justify-content:center"><button class="btn soft small" id="counter-reset">إعادة عدّاد اليوم</button><select class="select" id="tasbeeh-type"><option>سبحان الله</option><option>الحمد لله</option><option>الله أكبر</option><option>أستغفر الله</option></select></div></article></div>`;}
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
    $("#prayer-strip").innerHTML=PRAYERS.map(p=>`<article class="prayer-tile"><div class="prayer-top">${p.name}</div><strong>${state.times[p.key]?safe(formatClock(state.times[p.key])):"--:--"}</strong><label><input type="checkbox" data-prayer="${p.key}" ${completed[p.key]?"checked":""}> صلّيت</label></article>`).join("");
  }
  function formatClock(value){
    const raw=String(value).split(" ")[0];const [h,m]=raw.split(":").map(Number);
    if(!Number.isFinite(h)||!Number.isFinite(m))return value;
    return `${String(h%12||12).padStart(2,"0")}:${String(m).padStart(2,"0")} ${h>=12?"م":"ص"}`;
  }
  function renderSurahs(filter=""){
    const query=filter.trim().toLocaleLowerCase("ar");
    const matches=SURAHS.map((name,i)=>({name,i})).filter(s=>!query||s.name.includes(query)||String(s.i+1)===query);
    $("#surah-grid").innerHTML=matches.map(({name,i})=>`<button class="surah" data-surah="${i+1}"><span class="num">${i+1}</span><span><strong>${name}</strong><small>السورة رقم ${i+1}</small></span></button>`).join("")||"<p>لا توجد نتائج.</p>";
  }
  function renderAdhkar(){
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
  function renderCounters(){ $("#counter-today").textContent=state.tasbeeh.today;$("#counter-total").textContent=state.tasbeeh.total; }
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
    reader.innerHTML=`<article class="card quran-reader-card"><div class="quran-tools"><div><p class="eyebrow">تلاوة وتدبّر</p><h2 class="page-title">${SURAHS[selectedSurah-1]}</h2></div><div class="row"><select class="select" id="reciter"><option value="ar.alafasy">مشاري العفاسي</option><option value="ar.abdurrahmaansudais">عبدالرحمن السديس</option></select><select class="select" id="repeat-count" aria-label="تكرار الآية"><option value="1">تكرار مرة</option><option value="3">تكرار ٣ مرات</option><option value="5">تكرار ٥ مرات</option></select><button class="btn soft small" id="memorize-toggle">وضع التسميع</button><button class="btn soft small" id="bookmark-progress">حفظ التقدم</button></div></div><audio class="audio-player" id="quran-audio" controls></audio><p id="quran-status" style="color:var(--muted)">جارٍ تحميل السورة…</p><div class="ayah-list" id="ayah-list"></div><div class="row"><button class="btn" id="start-recitation">ابدئي التسميع بالصوت</button><button class="btn soft" id="stop-recitation">إيقاف</button></div><small id="speech-help">التعرّف الصوتي يعتمد على دعم المتصفح والاتصال، وقد يخطئ في التشكيل أو النطق.</small></article>`;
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
      const surah=event.target.closest("[data-surah]");if(surah){openSurah(surah.dataset.surah);return;}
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
    $("#counter-button").addEventListener("click",()=>{state.tasbeeh.today++;state.tasbeeh.total++;persist();renderCounters();});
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
