'use strict';
/* Static reader for the Master E.K. homoeopathy notes. No server, no build step for this file. */

const PLAYLIST = 'https://www.youtube.com/playlist?list=PLZUbOxFYVnnXaqbaORt3bh_I8H-POGM9B';
const TYPES = ['concept', 'remedy', 'person', 'text', 'place'];
const SERIES = ['junior-philosophy', 'senior-philosophy', 'materia-medica'];

const T = {
en: {brand:'Homoeopathy',remedies:'Remedies',lectures:'All lectures',ideas:'Ideas & people',search:'Search every lecture…',
 eyebrow:'Recorded classes, written up lecture by lecture',h1:'Homoeopathy as Master E.K. taught it',
 intro:'Dr. Ekkirala Krishnamacharya (1926–1984), known as Master E.K., was an Indian teacher, author and homoeopathy practitioner. These are his classes, for students and practitioners of homoeopathy and for anyone following his teaching.',
 lookup:'Look up a remedy',start:'New here? Start at lecture 1',ready:(a,b)=>`${a} of ${b} lectures ready.`,disc:'For study and historical reference; not medical advice.',
 quote:'Homeo means similar. Homoeopathy is the way of serving the sick according to the law of similars.',from:'From lecture 1',
 cont:'Continue where you stopped',course:'The course',jp:'Junior Philosophy',sp:'Senior Philosophy',mm:'Materia Medica',n:n=>n+' lectures',begin:'begin here',deeper:'go deeper',byrem:'remedy by remedy',
 dots:'One dot for each lecture. A filled dot is ready to read.',returns:'Ideas he returns to',allideas:'All ideas, remedies and people',yt:'Original recordings: the 117-lecture YouTube playlist ↗',
 home:'Home',first:'Read from the first part',notready:'This lecture is not ready yet.',notyet:'not ready yet',part:'Part',of:'of',covers:'What this part covers',also:'Also spoken of in other lectures',
 watch:'Watch on YouTube ↗',contents:'In this lecture',prev:'Previous',next:'Next',lecture:'lecture',smaller:'Smaller text',larger:'Larger text',copy:'Copy link',copied:'Link copied',
 short:'Type a few more letters.',found:(a,b)=>`${a} passages in ${b} lectures`,none:'Nothing found. Try a shorter word or another spelling.',allhits:n=>`All ${n} passages in this lecture`,more:'Show more lectures',
 matches:'Remedies, ideas and people',companion:'Study companion',close:'Close',alias:'Also',inthis:'In this lecture',background:'Background',discuss:'Lectures that discuss it',related:'Related',external:'Further reading',image:'View the picture',
 dev:'How the teaching develops',introduced:'Introduced',revisited:'Revisited',clarified:'Clarified',deepened:'Deepened',applied:'Applied',every:'Find every passage that names it',
 all:'All',concept:'Ideas',remedy:'Remedies',person:'People',text:'Texts',place:'Places',ideasIntro:'Drawn from the Philosophy lectures. Each one shows where he speaks of it.',fallback:''},
te: {brand:'హోమియోపతి',remedies:'ఔషధాలు',lectures:'అన్ని ఉపన్యాసాలు',ideas:'భావాలు, వ్యక్తులు',search:'అన్ని ఉపన్యాసాలలో వెతకండి…',
 eyebrow:'రికార్డు చేసిన తరగతులు, ఉపన్యాసం వారీగా',h1:'మాస్టర్ ఈ.కె. బోధించిన హోమియోపతి',
 intro:'డా. ఎక్కిరాల కృష్ణమాచార్య (1926–1984), మాస్టర్ ఈ.కె.గా ప్రసిద్ధులు, భారతీయ ఉపాధ్యాయుడు, రచయిత మరియు హోమియోపతి వైద్యుడు. ఇవి ఆయన తరగతులు: హోమియోపతి విద్యార్థులకు, వైద్యులకు, ఆయన బోధనను అనుసరించే అందరికీ.',
 lookup:'ఒక ఔషధాన్ని చూడండి',start:'కొత్తగా వచ్చారా? మొదటి ఉపన్యాసంతో ప్రారంభించండి',ready:(a,b)=>`${b} ఉపన్యాసాలలో ${a} సిద్ధంగా ఉన్నాయి.`,disc:'అధ్యయనం మరియు చారిత్రక సూచన కోసం మాత్రమే; ఇది వైద్య సలహా కాదు.',
 quote:'హోమియో అంటే పోలిన. సారూప్య సిద్ధాంతం ప్రకారం రోగులకు సేవ చేసే పద్ధతే హోమియోపతి.',from:'మొదటి ఉపన్యాసం నుండి',
 cont:'ఆపిన చోటు నుండి కొనసాగించండి',course:'పాఠ్యక్రమం',jp:'జూనియర్ ఫిలాసఫీ',sp:'సీనియర్ ఫిలాసఫీ',mm:'మెటీరియా మెడికా',n:n=>n+' ఉపన్యాసాలు',begin:'ఇక్కడ ప్రారంభించండి',deeper:'లోతైన అధ్యయనం',byrem:'ఔషధం వారీగా',
 dots:'ప్రతి ఉపన్యాసానికి ఒక చుక్క. చుక్క నిండి ఉంటే ఆ ఉపన్యాసం చదవడానికి సిద్ధంగా ఉంది.',returns:'ఆయన మళ్ళీ మళ్ళీ చెప్పే భావాలు',allideas:'అన్ని భావాలు, ఔషధాలు, వ్యక్తులు',yt:'మూల రికార్డింగులు: YouTubeలో 117 ఉపన్యాసాల ప్లేలిస్ట్ ↗',
 home:'మొదటి పేజీ',first:'మొదటి భాగం నుండి చదవండి',notready:'ఈ ఉపన్యాసం ఇంకా సిద్ధం కాలేదు.',notyet:'ఇంకా సిద్ధం కాలేదు',part:'భాగం',of:'/',covers:'ఈ భాగంలో ఉన్నవి',also:'ఇతర ఉపన్యాసాలలో ప్రస్తావన',
 watch:'YouTubeలో చూడండి ↗',contents:'ఈ ఉపన్యాసంలో',prev:'మునుపటిది',next:'తరువాతది',lecture:'ఉపన్యాసం',smaller:'చిన్న అక్షరాలు',larger:'పెద్ద అక్షరాలు',copy:'లింక్ కాపీ చేయి',copied:'లింక్ కాపీ అయింది',
 short:'మరికొన్ని అక్షరాలు టైప్ చేయండి.',found:(a,b)=>`${b} ఉపన్యాసాలలో ${a} భాగాలు`,none:'ఏమీ కనబడలేదు. చిన్న పదం లేదా మరో స్పెల్లింగ్ ప్రయత్నించండి.',allhits:n=>`ఈ ఉపన్యాసంలోని మొత్తం ${n} భాగాలు`,more:'మరిన్ని ఉపన్యాసాలు',
 matches:'ఔషధాలు, భావాలు, వ్యక్తులు',companion:'అధ్యయన సహాయకం',close:'మూసివేయి',alias:'ఇతర పేర్లు',inthis:'ఈ ఉపన్యాసంలో',background:'నేపథ్యం',discuss:'దీనిని చర్చించే ఉపన్యాసాలు',related:'సంబంధితవి',external:'మరింత చదవడానికి',image:'చిత్రం చూడండి',
 dev:'బోధన వికాసం',introduced:'పరిచయం',revisited:'మళ్లీ పరిశీలన',clarified:'స్పష్టీకరణ',deepened:'మరింత లోతైన వివరణ',applied:'అన్వయం',every:'దీనిని ప్రస్తావించిన అన్ని భాగాలు చూడండి',
 all:'అన్నీ',concept:'భావాలు',remedy:'ఔషధాలు',person:'వ్యక్తులు',text:'గ్రంథాలు',place:'స్థలాలు',ideasIntro:'ఇవి ఫిలాసఫీ ఉపన్యాసాల నుండి తీసుకున్నవి. ఒక్కోదాన్ని ఆయన ఎక్కడ ప్రస్తావించారో చూడవచ్చు.',fallback:'ఈ ఉపన్యాసానికి తెలుగు నోట్ ఇంకా లేదు; ఆంగ్ల నోట్ చూపబడుతోంది.'},
ru: {brand:'Гомеопатия',remedies:'Препараты',lectures:'Все лекции',ideas:'Идеи и люди',search:'Поиск по всем лекциям…',
 eyebrow:'Записанные занятия, лекция за лекцией',h1:'Гомеопатия, какой её преподавал Мастер Э.К.',
 intro:'Доктор Эккирала Кришнамачарья (1926–1984), известный как Мастер Э.К., был индийским преподавателем, автором и практиком гомеопатии. Это его занятия: для изучающих и практикующих гомеопатию и для всех, кто следует его учению.',
 lookup:'Найти препарат',start:'Впервые здесь? Начните с лекции 1',ready:(a,b)=>`Готово лекций: ${a} из ${b}.`,disc:'Для изучения и исторической справки; не является медицинской рекомендацией.',
 quote:'«Гомео» значит «подобный». Гомеопатия — это служение больным по закону подобия.',from:'Из лекции 1',
 cont:'Продолжить с места остановки',course:'Курс',jp:'Философия: младший курс',sp:'Философия: старший курс',mm:'Materia Medica',n:n=>'Лекций: '+n,begin:'начните здесь',deeper:'углублённый курс',byrem:'по препаратам',
 dots:'Одна точка на лекцию. Закрашенная точка: можно читать.',returns:'Идеи, к которым он возвращается',allideas:'Все идеи, препараты и люди',yt:'Оригинальные записи: плейлист из 117 лекций на YouTube ↗',
 home:'Главная',first:'Читать с первой части',notready:'Эта лекция ещё не готова.',notyet:'ещё не готова',part:'Часть',of:'из',covers:'Что входит в эту часть',also:'Упоминается и в других лекциях',
 watch:'Смотреть на YouTube ↗',contents:'В этой лекции',prev:'Назад',next:'Далее',lecture:'лекция',smaller:'Мельче',larger:'Крупнее',copy:'Копировать ссылку',copied:'Ссылка скопирована',
 short:'Введите ещё несколько букв.',found:(a,b)=>`Фрагментов: ${a}, лекций: ${b}`,none:'Ничего не найдено. Попробуйте более короткое слово.',allhits:n=>`Все фрагменты этой лекции (${n})`,more:'Показать ещё лекции',
 matches:'Препараты, идеи и люди',companion:'Пояснения',close:'Закрыть',alias:'Также',inthis:'В этой лекции',background:'Справка',discuss:'Лекции, где это обсуждается',related:'Связанные темы',external:'Дополнительно',image:'Посмотреть изображение',
 dev:'Развитие учения',introduced:'Введение',revisited:'Возвращение',clarified:'Уточнение',deepened:'Углубление',applied:'Применение',every:'Найти все фрагменты с этим названием',
 all:'Все',concept:'Понятия',remedy:'Препараты',person:'Люди',text:'Тексты',place:'Места',ideasIntro:'Из лекций по философии. Для каждого показано, где он об этом говорит.',fallback:'Русского конспекта этой лекции пока нет; показан английский.'},
fr: {brand:'Homéopathie',remedies:'Remèdes',lectures:'Toutes les leçons',ideas:'Idées et personnes',search:'Chercher dans toutes les leçons…',
 eyebrow:'Cours enregistrés, mis par écrit leçon par leçon',h1:'L’homéopathie telle que l’enseignait Master E.K.',
 intro:'Le Dr Ekkirala Krishnamacharya (1926–1984), connu sous le nom de Master E.K., était un enseignant, auteur et praticien de l’homéopathie indien. Voici ses cours, destinés aux étudiants et praticiens de l’homéopathie et à tous ceux qui suivent son enseignement.',
 lookup:'Consulter un remède',start:'Première visite ? Commencez par la leçon 1',ready:(a,b)=>`${a} leçons prêtes sur ${b}.`,disc:'Pour l’étude et à titre de référence historique ; ceci n’est pas un avis médical.',
 quote:'Homéo veut dire semblable. L’homéopathie est la manière de servir les malades selon la loi des semblables.',from:'Extrait de la leçon 1',
 cont:'Reprendre là où vous vous êtes arrêté',course:'Le cours',jp:'Philosophie, premier cycle',sp:'Philosophie, cycle avancé',mm:'Matière médicale',n:n=>n+' leçons',begin:'commencez ici',deeper:'pour approfondir',byrem:'remède par remède',
 dots:'Un point par leçon. Un point plein : la leçon peut être lue.',returns:'Les idées sur lesquelles il revient',allideas:'Toutes les idées, les remèdes et les personnes',yt:'Enregistrements d’origine : la liste des 117 leçons sur YouTube ↗',
 home:'Accueil',first:'Lire depuis la première partie',notready:'Cette leçon n’est pas encore prête.',notyet:'pas encore prête',part:'Partie',of:'sur',covers:'Ce que traite cette partie',also:'Également évoqué dans d’autres leçons',
 watch:'Voir sur YouTube ↗',contents:'Dans cette leçon',prev:'Précédente',next:'Suivante',lecture:'leçon',smaller:'Texte plus petit',larger:'Texte plus grand',copy:'Copier le lien',copied:'Lien copié',
 short:'Saisissez encore quelques lettres.',found:(a,b)=>`Passages : ${a} ; leçons : ${b}`,none:'Aucun résultat. Essayez un mot plus court ou une autre orthographe.',allhits:n=>`Tous les passages de cette leçon (${n})`,more:'Afficher plus de leçons',
 matches:'Remèdes, idées et personnes',companion:'Aide à l’étude',close:'Fermer',alias:'Aussi',inthis:'Dans cette leçon',background:'Contexte',discuss:'Leçons qui en parlent',related:'Voir aussi',external:'Pour aller plus loin',image:'Voir l’image',
 dev:'Comment l’enseignement se développe',introduced:'Introduction',revisited:'Reprise',clarified:'Précision',deepened:'Approfondissement',applied:'Application',every:'Trouver tous les passages qui le nomment',
 all:'Tout',concept:'Idées',remedy:'Remèdes',person:'Personnes',text:'Textes',place:'Lieux',ideasIntro:'Tirées des leçons de philosophie. Chacune montre où il en parle.',fallback:'La traduction française de cette leçon n’est pas encore prête ; le texte anglais est affiché.'},
de: {brand:'Homöopathie',remedies:'Mittel',lectures:'Alle Vorlesungen',ideas:'Ideen und Personen',search:'Alle Vorlesungen durchsuchen…',
 eyebrow:'Aufgezeichneter Unterricht, Vorlesung für Vorlesung niedergeschrieben',h1:'Homöopathie, wie Master E.K. sie lehrte',
 intro:'Dr. Ekkirala Krishnamacharya (1926–1984), bekannt als Master E.K., war ein indischer Lehrer, Autor und praktizierender Homöopath. Dies sind seine Vorlesungen für Studierende und Praktiker der Homöopathie und für alle, die seiner Lehre folgen.',
 lookup:'Ein Mittel nachschlagen',start:'Neu hier? Beginnen Sie mit Vorlesung 1',ready:(a,b)=>`${a} von ${b} Vorlesungen sind fertig.`,disc:'Zum Studium und als historische Referenz; kein medizinischer Rat.',
 quote:'Homöo bedeutet ähnlich. Homöopathie ist die Art, den Kranken nach dem Ähnlichkeitsgesetz zu dienen.',from:'Aus Vorlesung 1',
 cont:'Dort weiterlesen, wo Sie aufgehört haben',course:'Der Kurs',jp:'Philosophie für Anfänger',sp:'Philosophie für Fortgeschrittene',mm:'Materia Medica',n:n=>n+' Vorlesungen',begin:'hier beginnen',deeper:'zur Vertiefung',byrem:'Mittel für Mittel',
 dots:'Ein Punkt je Vorlesung. Ein gefüllter Punkt kann gelesen werden.',returns:'Gedanken, auf die er immer wieder zurückkommt',allideas:'Alle Ideen, Mittel und Personen',yt:'Originalaufnahmen: die YouTube-Playlist mit 117 Vorlesungen ↗',
 home:'Startseite',first:'Ab dem ersten Teil lesen',notready:'Diese Vorlesung ist noch nicht fertig.',notyet:'noch nicht fertig',part:'Teil',of:'von',covers:'Was dieser Teil behandelt',also:'Auch in anderen Vorlesungen erwähnt',
 watch:'Auf YouTube ansehen ↗',contents:'In dieser Vorlesung',prev:'Zurück',next:'Weiter',lecture:'Vorlesung',smaller:'Kleinere Schrift',larger:'Größere Schrift',copy:'Link kopieren',copied:'Link kopiert',
 short:'Geben Sie noch ein paar Buchstaben ein.',found:(a,b)=>`Fundstellen: ${a}, Vorlesungen: ${b}`,none:'Nichts gefunden. Versuchen Sie ein kürzeres Wort oder eine andere Schreibweise.',allhits:n=>`Alle Fundstellen in dieser Vorlesung (${n})`,more:'Weitere Vorlesungen anzeigen',
 matches:'Mittel, Ideen und Personen',companion:'Lernhilfe',close:'Schließen',alias:'Auch',inthis:'In dieser Vorlesung',background:'Hintergrund',discuss:'Vorlesungen, die davon handeln',related:'Verwandtes',external:'Weiterführende Literatur',image:'Bild ansehen',
 dev:'Wie sich die Lehre entfaltet',introduced:'Eingeführt',revisited:'Wieder aufgegriffen',clarified:'Geklärt',deepened:'Vertieft',applied:'Angewendet',every:'Alle Stellen finden, die es nennen',
 all:'Alle',concept:'Ideen',remedy:'Mittel',person:'Personen',text:'Schriften',place:'Orte',ideasIntro:'Aus den Philosophie-Vorlesungen. Bei jeder sehen Sie, wo er davon spricht.',fallback:'Die deutsche Übersetzung dieser Vorlesung ist noch nicht fertig; angezeigt wird der englische Text.'},
nl: {brand:'Homeopathie',remedies:'Middelen',lectures:'Alle lessen',ideas:'Ideeën en personen',search:'Zoek in alle lessen…',
 eyebrow:'Opgenomen lessen, les voor les uitgeschreven',h1:'Homeopathie zoals Master E.K. die onderwees',
 intro:'Dr. Ekkirala Krishnamacharya (1926–1984), bekend als Master E.K., was een Indiase leraar, auteur en homeopaat. Dit zijn zijn lessen, voor studenten en beoefenaars van de homeopathie en voor iedereen die zijn onderricht volgt.',
 lookup:'Zoek een middel op',start:'Nieuw hier? Begin bij les 1',ready:(a,b)=>`${a} van de ${b} lessen zijn klaar.`,disc:'Voor studie en historische raadpleging; geen medisch advies.',
 quote:'Homeo betekent gelijkend. Homeopathie is de manier om zieken te dienen volgens de wet van de gelijkenis.',from:'Uit les 1',
 cont:'Verder waar u was gebleven',course:'De cursus',jp:'Filosofie voor beginners',sp:'Filosofie voor gevorderden',mm:'Materia Medica',n:n=>n+' lessen',begin:'begin hier',deeper:'verdieping',byrem:'middel voor middel',
 dots:'Eén stip per les. Een gevulde stip kan gelezen worden.',returns:'Ideeën waarop hij terugkomt',allideas:'Alle ideeën, middelen en personen',yt:'Originele opnamen: de YouTube-afspeellijst met 117 lessen ↗',
 home:'Startpagina',first:'Lees vanaf het eerste deel',notready:'Deze les is nog niet klaar.',notyet:'nog niet klaar',part:'Deel',of:'van',covers:'Wat dit deel behandelt',also:'Ook in andere lessen besproken',
 watch:'Bekijk op YouTube ↗',contents:'In deze les',prev:'Vorige',next:'Volgende',lecture:'les',smaller:'Kleinere tekst',larger:'Grotere tekst',copy:'Link kopiëren',copied:'Link gekopieerd',
 short:'Typ nog een paar letters.',found:(a,b)=>`Passages: ${a}, lessen: ${b}`,none:'Niets gevonden. Probeer een korter woord of een andere spelling.',allhits:n=>`Alle passages in deze les (${n})`,more:'Meer lessen tonen',
 matches:'Middelen, ideeën en personen',companion:'Studiehulp',close:'Sluiten',alias:'Ook',inthis:'In deze les',background:'Achtergrond',discuss:'Lessen die erover gaan',related:'Verwant',external:'Verder lezen',image:'Bekijk de afbeelding',
 dev:'Hoe het onderricht zich ontwikkelt',introduced:'Ingevoerd',revisited:'Opnieuw bekeken',clarified:'Verduidelijkt',deepened:'Verdiept',applied:'Toegepast',every:'Alle passages zoeken die het noemen',
 all:'Alles',concept:'Ideeën',remedy:'Middelen',person:'Personen',text:'Geschriften',place:'Plaatsen',ideasIntro:'Uit de filosofielessen. Bij elk ziet u waar hij erover spreekt.',fallback:'De Nederlandse vertaling van deze les is nog niet klaar; de Engelse tekst wordt getoond.'}
};

const ICON = {
'junior-philosophy':'<path d="M32 50c-9-8-14-17-14-27 8 2 13 7 14 14 1-7 6-12 14-14 0 10-5 19-14 27Z"/><path d="M32 50c-13-2-22-9-26-20 9-1 17 3 22 10-2-10 0-19 4-27 5 8 7 17 4 27 5-7 13-11 22-10-4 11-13 18-26 20Z"/>',
'senior-philosophy':'<path d="M31 54V28M31 36 18 24M31 39l14-14M31 28 23 16M31 29l8-14"/><path d="M10 25c0-7 5-12 12-12 3-7 16-8 20 0 8-1 13 5 12 12 5 2 7 7 5 12-3 7-11 9-17 5-5 7-16 7-21 0-8 3-15-1-16-8-1-4 1-7 5-9Z"/><path d="M20 54h24"/>',
'materia-medica':'<path d="M18 48c7-11 15-21 28-31"/><path d="M23 37c-8-1-12-5-13-12 8-1 14 2 17 8"/><path d="M33 28c0-8 4-13 11-16 3 7 1 14-5 19"/><path d="M17 51h31"/>'};

const $ = (s, root = document) => root.querySelector(s);
const m = $('#m'), q = $('#q'), panelEl = $('#panel');
const store = {
  get(k) { try { return localStorage.getItem('mek-' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('mek-' + k, v); } catch (e) { /* private mode */ } }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let D, L, byP = {}, packs = {}, lg = 'en', current = null, spy = null, lastFocus = null, shown = '';
const t = k => T[lg][k];

marked.use({renderer: {html: token => esc(token.text), link(token) { return this.parser.parseInline(token.tokens); }}});

/* ---------- notes ---------- */
const note = p => (packs[lg] && packs[lg][p]) || (packs.en && packs.en[p]);
const translated = p => lg === 'en' || Boolean(packs[lg] && packs[lg][p]);
const clean = s => s.replace(/^core study note\s*:\s*/i, '').replace(/\s*\(core study note\)/i, '').replace(/\*\*|__|`/g, '').replace(/(^|\W)[*_](\S.*?\S)[*_](?=\W|$)/g, '$1$2').trim();
const plainOf = html => { const d = document.createElement('div'); d.innerHTML = html.replace(/<\/(p|li|td|th|h\d)>/g, ' </$1>'); return d.textContent.replace(/\s+/g, ' ').trim(); };
/* One block per paragraph, list item group, table or heading; block numbers are stable link targets. */
function blocks(p) {
  const n = note(p);
  if (n.B) return n.B;
  const tokens = marked.lexer(n.md).filter(k => k.type !== 'space' && k.type !== 'hr');
  if (tokens[0] && tokens[0].type === 'heading' && /^\d{3}\b/.test(tokens[0].text)) tokens.shift();
  return (n.B = tokens.map(k => {
    const one = Object.assign([k], {links: {}});
    const html = marked.parser(one);
    return k.type === 'heading' ? {h: k.depth, x: clean(k.text), html} : {html, x: plainOf(html)};
  }));
}
const heads = p => blocks(p).map((b, i) => ({b, i})).filter(o => o.b.h && o.b.h < 4);
/* Some notes open with a stock heading that says nothing about the lecture; skip those. */
const STOCK = /^(о чём это занятие|введение|обзор|итоги|పరిచయం|సారాంశం|introduction|overview|summary|core study note|vue d['’]ensemble|aperçu|résumé|überblick|übersicht|einleitung|einführung|zusammenfassung|overzicht|inleiding|samenvatting)(\s*\(.*\))?$|materia medica|^\d{3}\b|^[\w ]+-\s?\d+$/i;
const tidy = s => clean(s || '').replace(/^([IVX]+|\d+)\.\s+/, '').replace(/^[“"«](.*)[”"»]$/, '$1');
function headingTitle(p, lang) {
  const pack = packs[lang] && packs[lang][p];
  if (!pack) return '';
  const found = marked.lexer(pack.md).filter(k => k.type === 'heading').map(k => tidy(k.text)).find(x => x && !STOCK.test(x));
  return found || '';
}
function title(e) {
  const good = s => (s && !STOCK.test(s) ? s : '');
  return tidy(e.d[lg]) || (lg !== 'en' && headingTitle(e.p, lg)) || good(tidy(e.d.en)) || headingTitle(e.p, 'en') || (e.r ? t('part') + ' ' + (D.rem.find(r => r.n === e.r).p.indexOf(e.p) + 1) : e.t.replace(/-/g, ' '));
}
const full = e => (e.r ? e.r + ': ' : '') + title(e);

const sname = k => t({'junior-philosophy':'jp','senior-philosophy':'sp','materia-medica':'mm'}[k]);
const remName = r => (lg === 'en' || !r[lg]) ? '' : r[lg];

/* ---------- shared pieces ---------- */
function row(e, label) {
  const inner = `<span class="num">${esc(label || e.p)}</span><span>${esc(label ? title(e) : full(e))}<br><span class="soft">${e.dur}${e.ready ? '' : ' · ' + t('notyet')}</span></span>`;
  return e.ready ? `<a href="#l${e.p}">${inner}</a>` : `<span class="row soft">${inner}</span>`;
}
const en_ = id => (D.ent[id].l && D.ent[id].l[lg] ? D.ent[id].l[lg][0] : D.ent[id].n);
const es_ = id => (D.ent[id].l && D.ent[id].l[lg] ? D.ent[id].l[lg][1] : D.ent[id].s);
const allNames = id => [D.ent[id].n, ...D.ent[id].a, ...Object.values(D.ent[id].l || {}).map(x => x[0])];
const chip = id => `<a class="chip" href="#idea-${id}">${esc(en_(id))}</a>`;
function footer() {
  return `<footer class="soft"><a href="${PLAYLIST}" target="_blank" rel="noopener">${t('yt')}</a><br>${t('disc')}<br>
  Design proposal, lectures as of ${D.asof}. Français, Deutsch and Nederlands join once their notes are ready.${D.shots ? ' <a href="#compare">Compare with the current site</a>' : ''}</footer>`;
}

/* ---------- pages ---------- */
function home(jump) {
  const last = byP[store.get('last')], ready = L.filter(e => e.ready).length;
  const rem = [...D.rem].sort((a, b) => a.n.localeCompare(b.n)).map(r => {
    const n = r.p.filter(p => byP[p].ready).length;
    return `<a class="${n ? '' : 'off'}" href="#r${D.rem.indexOf(r)}" title="${n} / ${r.p.length}"><span>${esc(r.n)}<small>${esc(remName(r))}</small></span><span class="dots" aria-hidden="true">${r.p.map(p => `<i class="${byP[p].ready ? 'on' : ''}"></i>`).join('')}</span></a>`;
  }).join('');
  const count = s => L.filter(e => e.s === s).length;
  const scard = (href, s, sub) => `<a class="scard" href="${href}"><svg viewBox="0 0 64 64" aria-hidden="true">${ICON[s]}</svg><span><b>${sname(s)}</b><span class="soft">${t('n')(count(s))} · ${sub}</span></span></a>`;
  const ideas = Object.keys(D.ent).filter(id => D.ent[id].t === 'concept').slice(0, 14);
  m.innerHTML = `<section class="hero"><div><p class="eyebrow">${t('eyebrow')}</p><h1>${t('h1')}</h1><p>${t('intro')}</p>
    <div class="btns"><a class="btn fill" href="#remedies">${t('lookup')}</a><a class="btn" href="#l1">${t('start')}</a></div>
    <p class="soft">${t('ready')(ready, L.length)} ${t('disc')}</p></div>
    <blockquote class="quote">“${t('quote')}”<cite><a href="#l1">${t('from')}</a></cite></blockquote></section>
    ${last && last.ready ? `<a class="card" href="#l${last.p}"><span class="soft">${t('cont')}</span><br>${esc(full(last))}</a>` : ''}
    <h2 id="remedies">${t('remedies')}</h2><p class="soft">${t('dots')}</p><div class="remedies">${rem}</div>
    <h2 id="course">${t('course')}</h2><div class="series">
      ${scard('#s-junior-philosophy', 'junior-philosophy', t('begin'))}${scard('#s-senior-philosophy', 'senior-philosophy', t('deeper'))}${scard('#s-materia-medica', 'materia-medica', t('byrem'))}</div>
    <h2>${t('returns')}</h2><div class="chips">${ideas.map(chip).join('')}</div><p><a href="#ideas">${t('allideas')} →</a></p>${footer()}`;
  const el = jump && document.getElementById(jump);
  if (el) el.scrollIntoView(); else scrollTo(0, 0);
}
function lectureList(series) {
  const which = series ? [series] : SERIES;
  m.innerHTML = `<div class="narrow"><a href="#home">← ${t('home')}</a><h1>${series ? sname(series) : t('lectures')}</h1>
    ${which.map(s => `${series ? '' : `<h2 id="s-${s}">${sname(s)}</h2>`}<ul class="list">${L.filter(e => e.s === s).map(e => `<li>${row(e)}</li>`).join('')}</ul>`).join('')}${footer()}</div>`;
}
function countIn(p, words) {
  const re = new RegExp('(?<![\\p{L}])(' + words.map(rx).join('|') + ')', 'giu');
  return (note(p).md.match(re) || []).length;
}
function remedy(i) {
  const r = D.rem[i];
  if (!r) return home();
  const own = new Set(r.p), first = r.p.find(p => byP[p].ready);
  const other = L.filter(e => e.ready && !own.has(e.p)).map(e => ({e, n: countIn(e.p, r.q)})).filter(o => o.n > 1).sort((a, b) => b.n - a.n);
  const id = Object.keys(D.ent).find(k => D.ent[k].n.toLowerCase() === r.n.toLowerCase());
  m.innerHTML = `<div class="narrow"><a href="#remedies">← ${t('remedies')}</a><h1>${esc(r.n)} <span class="soft">${esc(remName(r))}</span></h1>
    ${first ? `<a class="btn fill" href="#l${first}">${t('first')}</a>` : `<p>${t('notready')}</p>`}
    ${id ? ` <a class="btn" href="#idea-${id}">${t('background')}</a>` : ''}
    <ul class="list">${r.p.map((p, n) => { const e = byP[p]; return `<li>${row(e, t('part') + ' ' + (n + 1))}${e.ready ? `<details class="in"><summary>${t('covers')}</summary>${heads(p).map(o => `<a href="#l${p}-${o.i}">${esc(o.b.x)}</a>`).join('')}</details>` : ''}</li>`; }).join('')}</ul>
    ${other.length ? `<h2>${t('also')}</h2><ul class="list">${other.slice(0, 15).map(o => `<li><a href="#in-${o.e.p}-r${i}"><span class="num">${o.n}×</span><span>${esc(full(o.e))}</span></a></li>`).join('')}</ul>` : ''}${footer()}</div>`;
}

/* ---------- lecture ---------- */
function underline(root, marks) {
  let seen = new Set();
  for (const block of root.children) {
    if (/^h[1-4]$/i.test(block.firstElementChild && block.firstElementChild.tagName)) { seen = new Set(); continue; }
    for (const [id, phrases] of marks) {
      if (seen.has(id)) continue;
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest('button,a,code,pre')) continue;
        const low = node.data.toLowerCase(), ph = [...phrases].sort((a, b) => b.length - a.length).find(x => low.includes(x.toLowerCase()));
        if (!ph) continue;
        const range = document.createRange(), at = low.indexOf(ph.toLowerCase());
        range.setStart(node, at); range.setEnd(node, at + ph.length);
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ent'; b.dataset.ent = id;
        range.surroundContents(b); seen.add(id); break;
      }
    }
  }
}
function textSize(step) {
  const size = Math.max(15, Math.min(25, Number(store.get('fs') || 19) + step));
  store.set('fs', size);
  document.documentElement.style.setProperty('--fs', size + 'px');
}
function lecture(p, at) {
  const e = byP[p];
  if (!e || !e.ready) { m.innerHTML = `<div class="narrow"><a href="#lectures">← ${t('lectures')}</a><h1>${e ? esc(full(e)) : ''}</h1><p>${t('notready')}</p></div>`; return; }
  current = p;
  const list = blocks(p), r = e.r && D.rem.find(x => x.n === e.r);
  const seq = r ? r.p : L.filter(x => x.s === e.s).map(x => x.p), k = seq.indexOf(p);
  const every = L.filter(x => x.ready).map(x => x.p), j = every.indexOf(p);
  const link = (n, label) => n ? `<a class="card" href="#l${n}"><span class="soft">${label}</span><br>${esc(full(byP[n]))}</a>` : '';
  const toc = heads(p).map(o => `<a href="#l${p}-${o.i}" data-i="${o.i}">${esc(o.b.x)}</a>`).join('');
  const back = r ? ['r' + D.rem.indexOf(r), r.n] : ['s-' + e.s, sname(e.s)];
  m.innerHTML = `<div class="reader"><nav class="toc" aria-label="${t('contents')}">${toc}</nav><article>
    <a href="#${back[0]}">← ${esc(back[1])}</a><h1>${esc(title(e))}</h1>
    <div class="soft">${r ? esc(r.n) + ', ' + t('part') + ' ' + (k + 1) + ' ' + t('of') + ' ' + seq.length : sname(e.s) + ', ' + t('lecture') + ' ' + (k + 1)} · ${e.dur} · <a href="${esc(e.url)}" target="_blank" rel="noopener">${t('watch')}</a></div>
    ${r && seq.length > 1 ? `<div class="chips">${seq.map((n, x) => byP[n].ready ? `<a class="chip ${n === p ? 'on' : ''}" href="#l${n}">${t('part')} ${x + 1}</a>` : '').join('')}</div>` : ''}
    <div class="tools"><button type="button" class="chip" data-size="-1" aria-label="${t('smaller')}">A−</button><button type="button" class="chip" data-size="1" aria-label="${t('larger')}">A+</button><button type="button" class="chip" id="copy">${t('copy')}</button></div>
    ${translated(p) ? '' : `<p class="card soft">${t('fallback')}</p>`}
    ${toc ? `<details class="mtoc card"><summary>${t('contents')}</summary>${toc}</details>` : ''}
    <div class="text" ${translated(p) ? '' : 'lang="en"'}>${list.map((b, i) => `<div id="b${i}">${b.html.replace(/<table>/g, '<div class="wide"><table>').replace(/<\/table>/g, '</table></div>')}</div>`).join('')}</div>
    ${toc ? `<button type="button" class="chip up" id="up">↑ ${t('contents')}</button>` : ''}
    <div class="pn">${link(every[j - 1], '← ' + t('prev'))}${link(every[j + 1], t('next') + ' →')}</div></article></div>`;
  underline($('.text'), note(p).mn);
  $('#copy').onclick = ev => {
    const done = () => { ev.target.textContent = t('copied'); };
    try { navigator.clipboard.writeText(location.href).then(done, () => {}); } catch (err) { /* clipboard refused */ }
  };
  const up = $('#up');
  if (up) up.onclick = () => { const d = $('.mtoc'); d.open = true; d.scrollIntoView(); };
  store.set('last', p);
  const target = at != null ? at : Number(store.get('at' + p) || 0);
  const el = target && document.getElementById('b' + target);
  if (el) {
    el.scrollIntoView();
    if (at != null) { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1800); }
  } else scrollTo(0, 0);
  const els = [...document.querySelectorAll('.text>[id]')];
  spy = () => {
    let cur = 0;
    for (const b of els) { if (b.getBoundingClientRect().top < 150) cur = Number(b.id.slice(1)); else break; }
    store.set('at' + p, cur);
    let on = null;
    for (const a of document.querySelectorAll('.toc a')) { a.classList.remove('on'); if (Number(a.dataset.i) <= cur) on = a; }
    if (on) on.classList.add('on');
  };
}

/* ---------- ideas and companion ---------- */
const discussing = id => L.filter(e => e.ready).map(e => ({e, mark: note(e.p).mn.find(x => x[0] === id)})).filter(o => o.mark);
function figure(x) {
  if (!x.img) return '';
  return `<figure><img src="${esc(x.img.src)}" alt="${esc(x.img.alt)}" onerror="this.remove()"><figcaption class="soft">${esc(x.img.caption)} <a href="${esc(x.img.sourceUrl)}" target="_blank" rel="noopener">${esc(x.img.sourceCredit)} ↗</a></figcaption></figure>`;
}
const external = x => x.ext.length ? `<p class="eyebrow">${t('external')}</p>${x.ext.map(s => `<p><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)} ↗</a></p>`).join('')}` : '';
const related = x => x.rel.filter(i => D.ent[i]);
function ideas(type) {
  const ids = Object.keys(D.ent).filter(id => !type || D.ent[id].t === type).sort((a, b) => en_(a).localeCompare(en_(b), lg));
  m.innerHTML = `<h1>${t('ideas')}</h1><p class="soft">${t('ideasIntro')}</p>
    <div class="chips">${['', ...TYPES].map(k => `<a class="chip ${k === (type || '') ? 'on' : ''}" href="#ideas${k ? '-' + k : ''}">${t(k || 'all')}</a>`).join('')}</div>
    <div class="grid">${ids.map(id => `<a class="card" href="#idea-${id}"><span class="soft">${t(D.ent[id].t)}</span><br>${esc(en_(id))}</a>`).join('')}</div>${footer()}`;
}
function idea(id) {
  const x = D.ent[id];
  if (!x) return ideas();
  const steps = D.prog[id] || [], seen = discussing(id);
  m.innerHTML = `<div class="narrow"><a href="#ideas">← ${t('ideas')}</a><h1>${esc(en_(id))}</h1><p class="soft">${t(x.t)}${x.a.length ? ' · ' + esc(x.a.join(' · ')) : ''}</p>
    ${figure(x)}<p>${esc(es_(id))}</p><a class="btn" href="#find-${id}">${t('every')}</a>
    ${steps.length ? `<h2>${t('dev')}</h2><ul class="list">${steps.filter(s => byP[s[0]].ready).map(s => `<li><a href="#l${s[0]}"><span class="num">${t(s[1])}</span><span>${esc(s[2][lg] || s[2].en)}<br><span class="soft">${esc(full(byP[s[0]]))}</span></span></a></li>`).join('')}</ul>` : ''}
    ${seen.length ? `<h2>${t('discuss')}</h2><ul class="list">${seen.map(o => `<li><a href="#l${o.e.p}"><span class="num">${o.e.p}</span><span>${esc(full(o.e))}<br><span class="soft">${esc(o.mark[2])}</span></span></a></li>`).join('')}</ul>` : ''}
    ${related(x).length ? `<h2>${t('related')}</h2><div class="chips">${related(x).map(chip).join('')}</div>` : ''}${external(x)}${footer()}</div>`;
}
function companion(id) {
  const x = D.ent[id];
  if (!x) return;
  const why = current && note(current).mn.find(y => y[0] === id);
  if (panelEl.hidden) lastFocus = document.activeElement;
  panelEl.hidden = false;
  panelEl.innerHTML = `<p class="eyebrow">${t('companion')} · ${t(x.t)}</p><button type="button" class="chip" id="shut">${t('close')}</button><h2>${esc(en_(id))}</h2>
    ${x.a.length ? `<p class="soft">${t('alias')}: ${esc(x.a.join(' · '))}</p>` : ''}${figure(x)}
    ${why && why[2] ? `<p class="eyebrow">${t('inthis')}</p><p>${esc(why[2])}</p>` : ''}
    <p class="eyebrow">${t('background')}</p><p>${esc(es_(id))}</p>
    <p><a href="#idea-${id}">${t('discuss')} →</a></p>
    ${related(x).length ? `<p class="eyebrow">${t('related')}</p><div class="chips">${related(x).map(i => `<button type="button" class="chip" data-ent="${i}">${esc(en_(i))}</button>`).join('')}</div>` : ''}${external(x)}`;
  $('#shut').onclick = closePanel;
  panelEl.scrollTop = 0;
  panelEl.focus();
}
function closePanel() {
  if (panelEl.hidden) return;
  panelEl.hidden = true;
  if (lastFocus && lastFocus.isConnected) lastFocus.focus({preventScroll: true});
}

/* ---------- search ---------- */
/* A name typed in one script also finds it written in the others. */
function variants(term) {
  const low = term.toLowerCase(), out = new Set([low]);
  if (low.length < 3) return [...out];
  for (const r of D.rem) if ([r.n, r.te, r.ru].some(n => n && n.toLowerCase().startsWith(low))) r.q.forEach(v => out.add(v));
  for (const id in D.ent) {
    const names = allNames(id).map(s => s.toLowerCase());
    if (names.includes(low)) names.forEach(v => out.add(v));
  }
  return [...out];
}
function passages(p, alts, words) {
  const hits = [];
  blocks(p).forEach((b, i) => {
    const low = b.x.toLowerCase();
    const whole = alts.find(a => low.includes(a));
    if (whole || (words.length > 1 && words.every(w => low.includes(w)))) hits.push({i, x: b.x, key: whole || words[0], phrase: Boolean(whole)});
  });
  return hits.sort((a, b) => b.phrase - a.phrase || a.i - b.i);
}
function snippet(h, keys) {
  const at = Math.max(0, h.x.toLowerCase().indexOf(h.key) - 70);
  const cut = (at ? '…' : '') + h.x.slice(at, at + 220) + (h.x.length > at + 220 ? '…' : '');
  return esc(cut).replace(new RegExp('(' + keys.map(k => rx(esc(k))).join('|') + ')', 'gi'), '<mark>$1</mark>');
}
function search(term, only, limit = 25) {
  term = term.trim();
  const latin = /^[\x00-\x7f]*$/.test(term);
  if (term.length < (latin ? 3 : 2)) { m.innerHTML = `<p class="soft">${t('short')}</p>`; return; }
  const low = term.toLowerCase(), words = low.split(/\s+/), alts = variants(term), keys = [...new Set([...alts, ...words.filter(w => w.length > 2)])];
  const res = [];
  for (const e of L) {
    if (!e.ready || (only && e.p !== only)) continue;
    const hits = passages(e.p, alts, words);
    if (hits.length) res.push({e, hits, score: hits.length + (e.r && alts.some(a => e.r.toLowerCase().startsWith(a)) ? 1000 : 0)});
  }
  res.sort((a, b) => b.score - a.score || a.e.p - b.e.p);
  const rems = only ? [] : D.rem.filter(r => [r.n, r.te, r.ru].some(n => n && n.toLowerCase().includes(low)));
  const ents = only ? [] : Object.keys(D.ent).filter(id => allNames(id).some(n => n.toLowerCase().includes(low))).slice(0, 12);
  const total = res.reduce((n, r) => n + r.hits.length, 0);
  const names = new Set(rems.map(r => r.n.toLowerCase()));
  const found = rems.map(r => `<a class="chip on" href="#r${D.rem.indexOf(r)}">${esc(r.n)} →</a>`).join('') + ents.filter(id => !names.has(D.ent[id].n.toLowerCase())).map(chip).join('');
  m.innerHTML = `<div class="narrow" aria-live="polite">${found ? `<p class="eyebrow">${t('matches')}</p><div class="chips">${found}</div>` : ''}
    <p class="soft">${total ? t('found')(total, res.length) : t('none')}</p>
    ${res.slice(0, limit).map(r => `<h3>${esc(full(r.e))}</h3>${r.hits.slice(0, only ? 200 : 3).map(h => `<a class="hit" href="#l${r.e.p}-${h.i}">${snippet(h, keys)}</a>`).join('')}${!only && r.hits.length > 3 ? `<a class="hit" href="#in-${r.e.p}-${encodeURIComponent(term.replace(/\s+/g, '+'))}">${t('allhits')(r.hits.length)} →</a>` : ''}`).join('')}
    ${res.length > limit ? `<button type="button" class="chip" id="more">${t('more')}</button>` : ''}</div>`;
  const more = $('#more');
  if (more) more.onclick = () => { const y = scrollY; search(term, only, limit + 50); scrollTo(0, y); };
}

function compare() {
  const pair = (head, text, name, cls) => `<h2>${head}</h2><p>${text}</p><div class="pair ${cls || ''}">${['cur', 'new'].map(w => `<figure><figcaption class="eyebrow">${w === 'cur' ? 'Current site' : 'Proposed'}</figcaption><img src="shots/${w}-${name}.jpg" alt="${w === 'cur' ? 'Current site' : 'Proposed design'}: ${head}"></figure>`).join('')}</div>`;
  m.innerHTML = `<h1>Current site and proposal, side by side</h1><p><a href="#home">← Open the proposal and try it</a></p>
    ${pair('Home', 'Says who it is for, puts every remedy one tap away and keeps search on every page.', 'home')}
    ${pair('Home on a phone', 'Remedies and the course are reachable from the first screen, with the language switch at the top.', 'phone', 'phone')}
    ${pair('A remedy lecture', 'Adds a contents list, the other parts of the same remedy, next and previous, and text size.', 'lec')}
    ${pair('Searching “retention of urine”', 'Current search covers Philosophy only. The proposal covers every lecture.', 'search')}${footer()}`;
}

/* ---------- routing ---------- */
/* Links shared from the current site keep working. */
function legacy(h) {
  let x;
  if ((x = h.match(/^\/lectures\/(\d+)(?:\?(.*))?$/))) {
    const p = Number(x[1]), section = Number(new URLSearchParams(x[2] || '').get('section'));
    const target = section && byP[p] && byP[p].ready ? blocks(p).map((b, i) => ({b, i})).filter(o => o.b.h === 2)[section - 1] : null;
    return 'l' + p + (target ? '-' + target.i : '');
  }
  if ((x = h.match(/^\/explore(?:\/([\w-]+))?/))) return x[1] ? 'idea-' + x[1] : 'ideas';
  if (h === '/') return 'home';
  return h;
}
function route() {
  if (!D) return;
  spy = null; current = null; panelEl.hidden = true;
  let h = location.hash.slice(1);
  const moved = legacy(h);
  if (moved !== h) { history.replaceState(null, '', '#' + moved); h = moved; }
  if (h === 'm') return;
  for (const a of document.querySelectorAll('nav.top a')) a.toggleAttribute('aria-current', h.startsWith(a.dataset.k) || (a.dataset.k === 'ideas' && h.startsWith('idea')));
  let x;
  if ((x = h.match(/^l(\d+)(?:-(\d+))?$/))) return lecture(Number(x[1]), x[2] != null ? Number(x[2]) : null);
  if (h === 'remedies' || h === 'course') return home(h);
  scrollTo(0, 0);
  if (h === 'lectures') return lectureList();
  if ((x = h.match(/^s-(.+)$/)) && SERIES.includes(x[1])) return lectureList(x[1]);
  if ((x = h.match(/^r(\d+)$/))) return remedy(Number(x[1]));
  if ((x = h.match(/^ideas(?:-(\w+))?$/))) return ideas(x[1]);
  if ((x = h.match(/^idea-([\w-]+)$/))) return idea(x[1]);
  if ((x = h.match(/^find-([\w-]+)$/)) && D.ent[x[1]]) return search(en_(x[1]));
  if ((x = h.match(/^in-(\d+)-(.+)$/))) {
    const rem = x[2].match(/^r(\d+)$/);
    return search(rem && D.rem[rem[1]] ? D.rem[rem[1]].n : decodeURIComponent(x[2]).replace(/\+/g, ' '), Number(x[1]));
  }
  if (h === 'compare' && D.shots) return compare();
  return home();
}

/* ---------- preferences and start ---------- */
function chrome() {
  document.documentElement.lang = lg;
  $('.brand').innerHTML = `<span class="full">Master E.K. · </span>${t('brand')}`;
  for (const a of document.querySelectorAll('nav.top a')) a.textContent = t(a.dataset.k);
  q.placeholder = t('search'); q.setAttribute('aria-label', t('search'));
  for (const b of document.querySelectorAll('[data-lg]')) b.setAttribute('aria-pressed', String(b.dataset.lg === lg));
  document.documentElement.style.setProperty('--head', $('header').offsetHeight + 'px');
}
const VERSION = (document.querySelector('script[src*="app.js"]').src.split('v=')[1] || '');
const getJSON = async name => { const res = await fetch('data/' + name + '.json?v=' + VERSION); if (!res.ok) throw new Error(name); return res.json(); };
async function setLang(next) {
  if (!T[next]) next = 'en';
  if (!packs[next]) { try { packs[next] = await getJSON(next); } catch (e) { next = 'en'; } }
  lg = next; store.set('lang', lg);
  q.value = ''; chrome(); route();
}
function theme(name) {
  document.documentElement.dataset.t = name;
  store.set('theme', name);
  for (const b of document.querySelectorAll('[data-theme]')) b.setAttribute('aria-pressed', String(b.dataset.theme === name));
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('button,a');
  if (!b) return;
  if (b.id === 'skip') { ev.preventDefault(); m.focus(); }
  else if (b.dataset.theme) theme(b.dataset.theme);
  else if (b.dataset.lg) setLang(b.dataset.lg);
  else if (b.dataset.size) textSize(Number(b.dataset.size));
  else if (b.dataset.ent && D) companion(b.dataset.ent);
  else if (b.tagName === 'A' && b.getAttribute('href') === location.hash) route();
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closePanel(); });
$('#sf').addEventListener('submit', ev => { ev.preventDefault(); q.blur(); });
let typing, scrolling;
q.addEventListener('input', () => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    spy = null; current = null; panelEl.hidden = true;
    if (!q.value.trim()) return route();
    scrollTo(0, 0); search(q.value);
  }, 250);
});
addEventListener('hashchange', () => { q.value = ''; route(); });
addEventListener('scroll', () => { clearTimeout(scrolling); scrolling = setTimeout(() => spy && spy(), 150); }, {passive: true});

theme(store.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
textSize(0);
Promise.all([getJSON('core'), getJSON('en')]).then(([core, en]) => {
  D = core; L = D.L; packs.en = en;
  for (const e of L) { byP[e.p] = e; if (!en[e.p]) e.ready = false; }
  return setLang(store.get('lang') || 'en');
}).catch(() => { m.textContent = 'The lectures could not be loaded. Please reload.'; });
