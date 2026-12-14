// Pelien ja projektien luettelo.
// Uuden projektin lisääminen: lisää uusi olio PROJECTS-taulukkoon
// ja ota GitHub Pages käyttöön kyseisessä repossa -> osoite on automaattisesti /<repon-nimi>/.

window.PROJECTS = [
  {
    id: 'seppapeli',
    title: 'Tao & Tingi',
    subtitle: 'Keskiaikainen seppäpeli',
    category: 'peli',
    badge: 'Peli',
    description:
      'Astu keskiaikaisen sepän pajaan. Asiakkaat tilaavat nauloja, työkaluja, aseita ja varusteita — taot ne minipeleinä ahjolla ja alasimella, ja tingit lopuksi hinnan tiskillä.',
    tags: ['Pikseligrafiikka', 'Minipelejä', 'Kauppa & maine'],
    playUrl: '/seppapeli/',
    localUrl: 'http://localhost:8000/',
    playLabel: 'Pelaa nyt',
    repoUrl: 'https://github.com/korkaloilmari/seppapeli',
    btnTop: '#ffe08a',
    btnMid: '#df9d30',
    btnBot: '#8b5412',
    art: 'forge',
  },
  {
    id: 'blind-command',
    title: 'SIGNAL // ZERO',
    subtitle: 'Analoginen sokea komentopeli',
    category: 'peli',
    badge: 'Peli',
    description:
      'Johda operaatiota ilman näköyhteyttä. Sijoita tiedustelijoilla seismisiä antureita ja mikrofoneja, tulkitse oskilloskoopin aaltoja, kolmiomittaa piilotettu tykistö ja torju vihollinen.',
    tags: ['Strategia', 'TDOA & tutka', 'Web Audio'],
    playUrl: '/blind-command/',
    localUrl: 'http://localhost:8001/',
    playLabel: 'Pelaa nyt',
    repoUrl: 'https://github.com/korkaloilmari/blind-command',
    btnTop: '#8ff7b2',
    btnMid: '#37b867',
    btnBot: '#185c32',
    art: 'radar',
  },
  {
    id: 'kapu',
    title: 'Sammakko & Sade',
    subtitle: 'Interaktiivinen sade- ja sammakkomaisema',
    category: 'kokeilu',
    badge: 'Kokeilu',
    description:
      'Rentouttava selainkokeilu, jossa voi vaihtaa päivän ja yön välillä, säätää sadetta, kuunnella syntetisoitua sammakkokuoroa ja tutkia sammakkolajeja.',
    tags: ['Äänimaisema', 'Luonto', 'Web Audio'],
    playUrl: '/kapu/',
    localUrl: 'https://korkaloilmari.github.io/kapu/',
    playLabel: 'Avaa',
    repoUrl: 'https://github.com/korkaloilmari/kapu',
    btnTop: '#a7e38c',
    btnMid: '#68b354',
    btnBot: '#35682a',
    art: 'pond',
  },
];
