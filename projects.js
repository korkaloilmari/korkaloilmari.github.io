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
