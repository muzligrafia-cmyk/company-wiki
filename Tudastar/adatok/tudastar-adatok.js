/* Tudástár adatok. Ezt a fájlt a Tudástár kezeli — kézzel ne szerkeszd. */
window.TUDASTAR_DATA = {
 "format": 1,
 "settings": {
  "passwordHash": null,
  "categories": [
   {
    "id": "k1",
    "name": "Általános",
    "desc": "A Tudástár használata, közös tudnivalók"
   },
   {
    "id": "k2",
    "name": "Lézervágás",
    "desc": "Színkódok, elrendezés, fájl-előkészítés"
   },
   {
    "id": "k3",
    "name": "Papírok és anyagok",
    "desc": "Márkák, grammsúlyok, vágás és hajtás"
   },
   {
    "id": "k4",
    "name": "Gépek",
    "desc": "Lézerek, vágóplotterek, nyomtatók"
   },
   {
    "id": "k5",
    "name": "Nyomdai gyártás",
    "desc": "Kifutók, borítékméretek, preflight"
   },
   {
    "id": "k6",
    "name": "Ügyfelek és kirakatok",
    "desc": "Visszatérő kirakatok, méretek, korábbi kampányok"
   },
   {
    "id": "k7",
    "name": "Szkriptek és eszközök",
    "desc": "Mit csinálnak az Illustrator-szkriptek"
   }
  ]
 },
 "entries": [
  {
   "id": "b-sugo",
   "title": "Hogyan használd a Tudástárat?",
   "category": "k1",
   "tags": [
    "súgó",
    "első lépések"
   ],
   "html": "<p>A Tudástár a cég közös tudása: hogyan csináljuk a dolgokat, milyen beállításokkal, mire kell figyelni. <strong>Olvasni bárki tudja</strong>, bármelyik böngészőben. <strong>Szerkeszteni</strong> csak a szerkesztői jelszóval lehet.</p><h2>Olvasás</h2><ul><li>Fent a keresőbe írj bármit — az ékezetek nem számítanak (az „illesztojel” is megtalálja az „illesztőjel”-et).</li><li>A <strong>kék</strong> link egy létező bejegyzésre mutat. A <strong>piros</strong> link olyan bejegyzésre, amit még senki nem írt meg.</li><li>Minden bejegyzés alján az <strong>Erre hivatkozik</strong> rész mutatja, mely bejegyzések említik ezt.</li><li>A képekre kattintva nagyban is megnézheted őket.</li><li>Ha valaki közben szerkesztett valamit, frissítsd az oldalt (F5).</li></ul><h2>Szerkesztés</h2><ol><li>Nyisd meg a Tudástárat <strong>Google Chrome</strong>-ban vagy <strong>Microsoft Edge</strong>-ben.</li><li>Kattints jobb fent a <strong>Szerkesztői mód</strong> gombra, és add meg a jelszót.</li><li>Első alkalommal a böngésző engedélyt kér a mappához: válaszd ki a NAS-on a <strong>Tudastar</strong> mappát (amelyikben az index.html van), majd engedélyezd a módosításokat.</li><li>Ezután bármelyik bejegyzésnél ott a <strong>Szerkesztés</strong> gomb, fent pedig az <strong>Új bejegyzés</strong>.</li></ol><h3>Hivatkozás egy másik bejegyzésre</h3><p>Jelöld ki a szöveget: felugrik egy sötét sáv. Kattints a <strong>Bejegyzésre hivatkozás</strong> gombra, és válaszd ki a bejegyzést a listából. Ha még nincs ilyen bejegyzés, válaszd az <strong>Új bejegyzés</strong> sort — ebből piros link lesz, amíg valaki meg nem írja. Gyorsabb út: írás közben gépeld be, hogy <strong>[[</strong>.</p><h3>Képek</h3><p>A <strong>Képrács</strong> gombbal tehetsz be képeket. Az oszlopok és sorok számát a rács tetején állíthatod; egy sorhoz vagy egy oszlophoz állítsd 1-re. Képet húzhatsz is a rácsra, vagy bemásolhatod (Ctrl+V).</p><h3>Mentés és előzmények</h3><p>Mentés: <strong>Mentés</strong> gomb vagy Ctrl+S. Minden mentés előtt a régi változat bekerül az <strong>Előzmények</strong> közé, így semmi nem vész el véglegesen. Ha ketten egyszerre szerkesztitek ugyanazt, mindkét változat megmarad.</p><div class=\"doboz\" data-tipus=\"info\"><p>Minden funkció részletes leírása a bal oldali <strong>Súgó</strong> menüpontban található.</p></div><blockquote>A Tudástár fájljai a NAS-on, a Tudastar mappában vannak. Ezeket kézzel ne mozgasd és ne nevezd át — a Tudástár maga kezeli őket.</blockquote>",
   "attachments": [],
   "created": "2026-12-11T12:02:08.778Z",
   "updated": "2026-12-11T12:02:08.778Z",
   "updatedBy": "Tudástár",
   "rev": 1
  },
  {
   "id": "b-lezerszinek",
   "title": "Lézeres színkódok",
   "category": "k2",
   "tags": [
    "lézer",
    "fájl-előkészítés",
    "színek"
   ],
   "html": "<p>A lézerszoftver (<a data-title=\"Trotec Ruby\" href=\"#\">Trotec Ruby</a>) kizárólag a vonal <strong>pontos RGB-színe</strong> alapján dönti el, mit csináljon vele. Nincs tűrés: ami majdnem piros, az nem piros. Minden csatorna 0 vagy 255, és a fájl mindig RGB, soha nem CMYK.</p><h2>A színek</h2><table><thead><tr><th>Szín</th><th>RGB</th><th>Mit csinál a lézer</th></tr></thead><tbody><tr><td><span class=\"szin\" data-szin=\"#00FF00\" data-nev=\"Lézer — belső vágás\"></span>Zöld</td><td>0, 255, 0</td><td>Belső vágás</td></tr><tr><td><span class=\"szin\" data-szin=\"#FF00FF\" data-nev=\"Lézer — külső vágás\"></span>Pink</td><td>255, 0, 255</td><td>Külső vágás — csak ha az alkatrészben vannak kivágások</td></tr><tr><td><span class=\"szin\" data-szin=\"#FF0000\" data-nev=\"Lézer — bígelés\"></span>Piros</td><td>255, 0, 0</td><td>Bígelés — kifelé hajlik</td></tr><tr><td><span class=\"szin\" data-szin=\"#0000FF\" data-nev=\"Lézer — perforálás\"></span>Kék</td><td>0, 0, 255</td><td>Perforálás — befelé hajlik</td></tr><tr><td><span class=\"szin\" data-szin=\"#000000\" data-nev=\"Lézer — karc / gravír\"></span>Fekete</td><td>0, 0, 0</td><td>Vonalként karc, kitöltésként gravírozás</td></tr></tbody></table><div class=\"doboz\" data-tipus=\"figyelem\"><p>CMYK fájlt soha ne küldj a lézerre — a gép csak a pontos RGB-színeket ismeri fel.</p></div><h2>Amit érdemes megjegyezni</h2><ul><li>A lyuk nélküli, egyszerű körvonal <strong>zöld</strong>, nem pink. Lásd: <a data-title=\"Egymásba ágyazott alkatrészek színezése\" href=\"#\">Egymásba ágyazott alkatrészek színezése</a>.</li><li>A fekete kitöltésű formáknak nincs körvonala — ezeket gravírozza a gép.</li><li>Nincs vágómaszk, ecset, változó vonalvastagság és effekt.</li><li>Futtasd a <a data-title=\"Cleanup.js\" href=\"#\">Cleanup.js</a>, majd a <a data-title=\"Prep.js\" href=\"#\">Prep.js</a> szkriptet, és nézd át kézzel.</li></ul><p>Részletek a Tudástár használatáról: <a data-entry=\"b-sugo\" data-title=\"Hogyan használd a Tudástárat?\" href=\"#\">Hogyan használd a Tudástárat?</a></p>",
   "attachments": [],
   "created": "2026-12-11T12:02:08.778Z",
   "updated": "2026-12-11T12:02:08.778Z",
   "updatedBy": "Tudástár",
   "rev": 1
  }
 ]
};
