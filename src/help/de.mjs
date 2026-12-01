// Hilfe von kozue.app auf Deutsch (übersetzt aus es.mjs). Namen in „“ sind die der App in dieser Sprache.
export default {
  nav: 'Hilfe',
  changes: 'Neuigkeiten',
  title: 'Hilfe · Kozue',
  description: 'So verbindest du Kozue mit Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS oder Fever oder nutzt es ohne Server – und Antworten auf häufige Fragen.',
  h1: 'Hilfe',
  toc: 'Auf dieser Seite',
  guidesH: 'Deinen Dienst verbinden',
  guidesIntro: 'Beim ersten Start fragt Kozue, welchen Dienst du nutzt. Um später ein weiteres Konto hinzuzufügen: die Schaltfläche „Einstellungen“ oben in der Seitenleiste, dann „Verbindung“ → „Konto hinzufügen“. Du kannst mehrere Konten haben und per Klick auf das Kozue-Logo zwischen ihnen wechseln.',
  inService: 'In {s}',
  inServer: 'Auf deinem Server',
  inKozue: 'In Kozue',
  guides: [
    {
      id: 'local', h: 'Ohne Server',
      p: 'Kozue lädt deine Feeds selbst herunter und speichert alles auf deinem PC. Du musst dich nirgends registrieren.',
      kozue: [
        'Wähle „Ohne Server“ und klicke auf „Ohne Server starten“.',
        'Füge Feeds mit der Schaltfläche **+** in der Seitenleiste hinzu: Die Adresse des Feeds oder die der Website reicht, Kozue findet den Feed.',
        'Kommst du von einem anderen Reader, importiere deine Abonnements mit „OPML importieren…“.',
      ],
      note: 'Alles funktioniert, auch der Volltext. Nur die Synchronisierung mit anderen Geräten fehlt: Dafür brauchst du einen Dienst.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Öffne „Einstellungen“ → „API-Schlüssel“ und erstelle einen neuen Schlüssel (zum Beispiel mit dem Namen Kozue).',
        'Kopiere den Schlüssel.',
      ],
      kozue: [
        '„Dienst“: Miniflux.',
        '„Server-URL“: die Adresse, mit der du Miniflux öffnest, ohne `/v1` (zum Beispiel `https://miniflux.example.com`).',
        '„API-Schlüssel“: der Schlüssel, den du gerade kopiert hast.',
      ],
      note: 'Mit Miniflux funktioniert alles: Volltext, Suche auf dem Server und die Synchronisierung von Tags, Links und Filtern zwischen deinen PCs.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'Als Administrator unter „Administration“ → „Authentifizierung“ den API-Zugriff erlauben.',
        'Lege in deinem Profil ein API-Passwort fest. Es ist ein anderes als das zum Anmelden im Web.',
      ],
      kozue: [
        '„Dienst“: Google-Reader-API.',
        '„Server-URL“: die Adresse deines FreshRSS mit `/api/greader.php` am Ende (zum Beispiel `https://freshrss.example.com/api/greader.php`). FreshRSS zeigt sie in deinem Profil an.',
        '„Benutzername oder E-Mail“: dein FreshRSS-Benutzername. „Passwort“: das API-Passwort.',
      ],
      note: 'FreshRSS hat auch eine Fever-API (siehe unten), aber mit der Google-Reader-API kannst du zusätzlich Feeds und Ordner anlegen.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux und andere mit Google-Reader-API',
      kozue: [
        '„Dienst“: Google-Reader-API.',
        '„Server-URL“: `https://theoldreader.com` für The Old Reader oder `https://bazqux.com` für BazQux.',
        '„Benutzername oder E-Mail“ und „Passwort“: die deines Kontos.',
      ],
      note: 'Auch Miniflux hat diese API: Aktiviere sie in Miniflux unter „Einstellungen“ → „Integrationen“ → „Google Reader“ mit eigenem Benutzernamen und Passwort und nutze die Adresse deines Miniflux. Trotzdem ist bei Miniflux die eigene Verbindung besser, sie kann mehr.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Öffne „Einstellungen“ → „Entwickler“ und erstelle eine App (der Name ist egal, zum Beispiel Kozue).',
        'Kopiere ihre App ID und ihren App Key.',
        'Meldest du dich bei Inoreader mit Google oder Apple an, lege zuerst ein Passwort für dein Konto fest: Kozue meldet sich mit E-Mail und Passwort an.',
      ],
      kozue: [
        '„Dienst“: Inoreader. Die „Server-URL“ kann leer bleiben.',
        '„Benutzername oder E-Mail“ und „Passwort“: die deines Inoreader-Kontos.',
        '„App ID“ und „App Key“: die deiner App.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Installiere die App News in deiner Nextcloud, falls noch nicht geschehen.',
        'Erstelle unter „Persönliche Einstellungen“ → „Sicherheit“ → „Geräte & Sitzungen“ ein App-Passwort mit dem Namen Kozue.',
      ],
      kozue: [
        '„Dienst“: Nextcloud News.',
        '„Server-URL“: die Hauptadresse deiner Nextcloud (zum Beispiel `https://cloud.example.com`).',
        '„Benutzername oder E-Mail“: dein Nextcloud-Benutzername. „Passwort“: das App-Passwort.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '„Dienst“: Feedbin. Die „Server-URL“ kann leer bleiben.',
        '„Benutzername oder E-Mail“ und „Passwort“: E-Mail und Passwort deines Feedbin-Kontos.',
      ],
      note: 'Feedbin bietet Volltext. Seine Tags erscheinen in Kozue als Ordner.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '„Dienst“: NewsBlur. Lass die „Server-URL“ leer, außer du betreibst einen eigenen NewsBlur-Server.',
        '„Benutzername oder E-Mail“ und „Passwort“: die deines NewsBlur-Kontos.',
      ],
      note: 'NewsBlur bietet Volltext.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'Aktiviere in den „Einstellungen“ den API-Zugriff und speichere.',
      ],
      kozue: [
        '„Dienst“: Tiny Tiny RSS.',
        '„Server-URL“: die Adresse, mit der du Tiny Tiny RSS öffnest (zum Beispiel `https://example.com/tt-rss`).',
        '„Benutzername oder E-Mail“ und „Passwort“: die deines Benutzers.',
      ],
      note: 'Ordner werden in der Weboberfläche von Tiny Tiny RSS angelegt und sortiert.',
    },
    {
      id: 'fever', h: 'Fever-API (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: Nutze dasselbe API-Passwort wie für die Google-Reader-API (siehe FreshRSS).',
        'Miniflux: unter „Einstellungen“ → „Integrationen“ → „Fever“ aktivieren und Benutzername und Passwort festlegen.',
      ],
      kozue: [
        '„Dienst“: Fever-API.',
        '„Server-URL“: bei FreshRSS die Adresse mit `/api/fever.php` am Ende, bei Miniflux mit `/fever/`.',
        '„Benutzername oder E-Mail“ und „Passwort“: die der Fever-API.',
      ],
      note: 'Mit Fever kannst du nur lesen und markieren: Feeds werden auf dem Server hinzugefügt und gelöscht, und aus Kozue lässt sich kein OPML importieren. Hat dein Server eine andere API, nimm lieber die.',
    },
  ],
  troubleH: 'Wenn die Verbindung nicht klappt',
  trouble: [
    'Kozue sagt dir, was passiert ist und was zu tun ist. Am häufigsten:',
    '**Ungültiges Passwort:** FreshRSS braucht das API-Passwort, nicht das fürs Web; bei Nextcloud am besten ein App-Passwort (Pflicht, wenn du die Zwei-Faktor-Anmeldung nutzt).',
    '**„Diese Adresse ist nicht die von …“:** Prüfe das Ende der Adresse (`/api/greader.php`, `/api/fever.php`, `/fever/`). Bei Miniflux ohne `/v1`.',
    '**`http://`:** Kozue nutzt `http://` nur in deinem Heimnetz oder in Tailscale. Im Internet muss die Adresse mit `https://` beginnen.',
    '**Ungültiges Zertifikat:** abgelaufen, selbst signiert oder für einen anderen Namen. So schickt Kozue dein Passwort nicht.',
    '**Tailscale oder ein VPN:** Liegt dein Server in Tailscale, prüfe, ob Tailscale verbunden ist. Mit einem VPN wie NordVPN nimm Kozue und Tailscale in dessen Split-Tunneling auf.',
  ],
  youtubeH: "YouTube-Livestreams: der API-Schlüssel",
  youtube: {
    p: "Kozue kann dir melden, wenn deine YouTube-Kanäle live gehen. Dafür braucht es einen YouTube-API-Schlüssel – kostenlos und deiner: Kozue liest keine YouTube-Seiten, weil die Nutzungsbedingungen das nicht erlauben. Ohne Schlüssel sind die YouTube-Kanäle, die du zu Live hinzufügst, Verknüpfungen zu ihrer Seite.",
    steps: [
      "Melde dich mit deinem Google-Konto in der [Google Cloud Console](https://console.cloud.google.com/) an und lege ein Projekt an (zum Beispiel „Kozue“). Eine Karte ist nicht nötig.",
      "Unter „APIs & Dienste“ → „Bibliothek“ nach **YouTube Data API v3** suchen und „Aktivieren“ klicken.",
      "Unter „APIs & Dienste“ → „Anmeldedaten“ auf „Anmeldedaten erstellen“ → „API-Schlüssel“ klicken und den Schlüssel kopieren.",
      "Empfohlen: beim Schlüssel „API-Einschränkungen“ → „Schlüssel einschränken“ und nur YouTube Data API v3 wählen.",
      "In Kozue: „Einstellungen“ → „Lesen“ → „YouTube-API-Schlüssel“. Schlüssel einfügen und „Schlüssel speichern“ klicken.",
    ],
    note: "Google gibt pro Projekt 10.000 Einheiten am Tag, und Kozue verbraucht eine pro 50 abgefragte Videos: bei 100 Kanälen etwa 4.000 am Tag. Kozue schaut sich die letzten 15 Videos jedes Kanals an, daher kann ein Dauer-Livestream fehlen, der vor Monaten begann. Mit dem Schlüssel kannst du Kanäle auch über ihren @Namen hinzufügen; ohne ihn nimm die Kanal-ID (auf YouTube „Kanal teilen“ → „Kanal-ID kopieren“). Der Schlüssel wird verschlüsselt auf deinem PC gespeichert und nur an Google gesendet. Die Menünamen der Konsole können je nach Sprache abweichen.",
  },
  faqH: 'Häufige Fragen',
  faq: [
    ['Ist Kozue kostenlos?', 'Ja. Kostenlos im Microsoft Store und auf GitHub, ohne Werbung und ohne In-App-Käufe.'],
    ['Brauche ich ein Konto oder einen Server?', 'Nein. Mit „Ohne Server“ lädt Kozue die Feeds auf deinen PC. Nutzt du schon einen Feed-Dienst, verbinde ihn, und du liest dasselbe wie auf dem Handy.'],
    ['Synchronisiert es mit dem Handy oder anderen PCs?', 'Mit einem Dienst ja: Gelesenes, Favoriten und Feeds liegen auf dem Server, also sieht jede App mit diesem Konto dasselbe. Ohne Server bleibt alles auf diesem PC.'],
    ['Welche Daten sammelt Kozue?', 'Keine. Es gibt keine Statistiken und keine Telemetrie, und Kozue sendet nichts von sich aus. Fehler werden nur auf deinem PC protokolliert und nur gesendet, wenn du auf „An GitHub senden …“ klickst. Mehr in der [Datenschutzerklärung]({privacy}).'],
    ['Wo werden meine Passwörter gespeichert?', 'Auf deinem PC, von Windows verschlüsselt. Sie verlassen ihn nie, auch nicht in der Sicherung der Einstellungen.'],
    ['Wie übernehme ich meine Abonnements aus einem anderen Reader?', 'Exportiere in deinem bisherigen Reader eine OPML-Datei. Importiere sie in Kozue am Ende der Einrichtung oder später unter „Einstellungen“ → „Daten“ → „Abonnements (OPML)“ → „Importieren…“.'],
    ['Funktioniert es offline?', 'Ja. Mit einem Dienst speichert Kozue bis zu 1000 ungelesene Artikel und alle Favoriten auf dem PC, und was du offline markierst, wird gesendet, sobald wieder Netz da ist. Ohne Server ist ohnehin alles auf deinem PC.'],
    ['Wie ziehe ich Kozue auf einen anderen PC um?', 'Klicke unter „Einstellungen“ → „Daten“ → „Kozue-Einstellungen“ auf „Exportieren…“ und auf dem anderen PC auf „Importieren…“. Passwörter sind nicht in der Datei: Kozue fragt danach. Mit einem Dienst liegen deine Feeds schon auf dem Server; ohne Server exportiere sie zusätzlich als OPML.'],
    ['Was ist der Unterschied zwischen der Store- und der GitHub-Version?', 'Es ist dasselbe Kozue. Die Store-Version ist von Microsoft signiert und aktualisiert sich selbst. Die GitHub-Version (der Installer) aktualisiert sich seit 0.40.0 ebenfalls selbst; das lässt sich unter „Einstellungen“ → „Daten“ → „Nach Updates suchen“ abschalten. Die portable Version meldet nur, dass es eine neue Version gibt. Beide können gleichzeitig installiert sein: Jede speichert ihre Daten getrennt.'],
    ['Windows sagt, das Installationsprogramm sei nicht erkannt. Ist es sicher?', 'Das Installationsprogramm von GitHub ist noch nicht signiert, und Windows warnt bei neuen, unsignierten Apps. Klicke auf „Weitere Informationen“ → „Trotzdem ausführen“. Willst du die Warnung vermeiden, installiere Kozue aus dem Microsoft Store.'],
    ['Gibt es Tastenkürzel?', 'Viele: `j` und `k` zum Wechseln zwischen Artikeln, Leertaste zum Weiterblättern, `m` für gelesen oder ungelesen, `t` für den Volltext … Drücke `?` in Kozue, um alle zu sehen.'],
    ['Kann ich die Sprache ändern?', 'Ja, unter „Einstellungen“ → „Darstellung“ → „Sprache“. Kozue gibt es in 13 Sprachen; „Automatisch“ nimmt die Sprache von Windows.'],
    ['Was brauche ich dafür?', 'Windows 10 (1809) oder neuer, 64 Bit.'],
    ['Ich habe einen Fehler gefunden oder eine Idee. Wo melde ich das?', 'Auf [GitHub](https://github.com/kozue-app/kozue/issues) oder per E-Mail an hello@kozue.app. Hatte Kozue einen Fehler, bereitet „Einstellungen“ → „Diagnose“ → „An GitHub senden …“ den Bericht vor, ohne deine Adressen und Passwörter, und du prüfst ihn vor dem Absenden.'],
  ],
};
