// Guida di kozue.app in italiano (tradotta da es.mjs). I nomi tra «» sono quelli dell’app in questa lingua.
export default {
  nav: 'Aiuto',
  changes: 'Novità',
  title: 'Aiuto · Kozue',
  description: 'Come collegare Kozue a Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS o Fever, o usarlo senza server, e le risposte alle domande frequenti.',
  h1: 'Aiuto',
  toc: 'In questa pagina',
  guidesH: 'Collegare il tuo servizio',
  guidesIntro: 'La prima volta che apri Kozue ti chiede quale servizio usi. Per aggiungere un altro account più tardi: il pulsante «Impostazioni» in alto nella barra laterale, poi «Connessione» → «Aggiungi account». Puoi averne diversi e passare dall’uno all’altro facendo clic sul logo di Kozue.',
  inService: 'In {s}',
  inServer: 'Sul tuo server',
  inKozue: 'In Kozue',
  guides: [
    {
      id: 'local', h: 'Senza server',
      p: 'Kozue scarica da sé i tuoi feed e tiene tutto sul tuo PC. Non serve registrarsi da nessuna parte.',
      kozue: [
        'Scegli «Senza server» e fai clic su «Inizia senza server».',
        'Aggiungi fonti con il pulsante **+** della barra laterale: va bene l’indirizzo del feed o quello del sito, Kozue trova il feed.',
        'Se vieni da un altro lettore, importa le tue iscrizioni con «Importa OPML…».',
      ],
      note: 'Funziona tutto, anche il testo completo. Manca solo la sincronizzazione con altri dispositivi: per quella, usa un servizio.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Apri «Impostazioni» → «Chiavi API» e crea una nuova chiave (per esempio chiamata Kozue).',
        'Copia la chiave.',
      ],
      kozue: [
        '«Servizio»: Miniflux.',
        '«URL del server»: l’indirizzo con cui apri Miniflux, senza `/v1` (per esempio `https://miniflux.example.com`).',
        '«Chiave API»: la chiave appena copiata.',
      ],
      note: 'Con Miniflux funziona tutto: testo completo, ricerca sul server e sincronizzazione di etichette, link e filtri tra i tuoi PC.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'Come amministratore, in «Amministrazione» → «Autenticazione», consenti l’accesso all’API.',
        'Nel tuo profilo, imposta una password per l’API. È diversa da quella per entrare nel sito.',
      ],
      kozue: [
        '«Servizio»: API di Google Reader.',
        '«URL del server»: l’indirizzo del tuo FreshRSS che termina con `/api/greader.php` (per esempio `https://freshrss.example.com/api/greader.php`). FreshRSS lo mostra nel tuo profilo.',
        '«Utente o e-mail»: il tuo utente FreshRSS. «Password»: la password dell’API.',
      ],
      note: 'FreshRSS ha anche un’API di Fever (vedi più sotto), ma con quella di Google Reader puoi anche aggiungere fonti e cartelle.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux e altri con API di Google Reader',
      kozue: [
        '«Servizio»: API di Google Reader.',
        '«URL del server»: `https://theoldreader.com` per The Old Reader o `https://bazqux.com` per BazQux.',
        '«Utente o e-mail» e «Password»: quelli del tuo account.',
      ],
      note: 'Anche Miniflux ha questa API: attivala in Miniflux in «Impostazioni» → «Integrazioni» → «Google Reader», con un utente e una password propri, e usa l’indirizzo del tuo Miniflux. Comunque, con Miniflux è meglio il suo collegamento diretto, che ha più funzioni.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Apri «Preferenze» → «Sviluppatore» e crea un’app (il nome non conta, per esempio Kozue).',
        'Copia il suo App ID e la sua App Key.',
        'Se accedi a Inoreader con Google o Apple, imposta prima una password per il tuo account: Kozue accede con e-mail e password.',
      ],
      kozue: [
        '«Servizio»: Inoreader. L’«URL del server» può restare vuoto.',
        '«Utente o e-mail» e «Password»: quelli del tuo account Inoreader.',
        '«App ID» e «App Key»: quelli della tua app.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Installa l’app News sul tuo Nextcloud, se non c’è già.',
        'In «Impostazioni personali» → «Sicurezza» → «Dispositivi e sessioni», crea una password per le applicazioni chiamata Kozue.',
      ],
      kozue: [
        '«Servizio»: Nextcloud News.',
        '«URL del server»: l’indirizzo principale del tuo Nextcloud (per esempio `https://cloud.example.com`).',
        '«Utente o e-mail»: il tuo utente Nextcloud. «Password»: la password per le applicazioni.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '«Servizio»: Feedbin. L’«URL del server» può restare vuoto.',
        '«Utente o e-mail» e «Password»: l’e-mail e la password del tuo account Feedbin.',
      ],
      note: 'Feedbin offre il testo completo. Le sue etichette compaiono in Kozue come cartelle.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '«Servizio»: NewsBlur. Lascia vuoto l’«URL del server», a meno che tu non abbia un tuo server NewsBlur.',
        '«Utente o e-mail» e «Password»: quelli del tuo account NewsBlur.',
      ],
      note: 'NewsBlur offre il testo completo.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'Nelle «Preferenze», attiva l’accesso all’API e salva.',
      ],
      kozue: [
        '«Servizio»: Tiny Tiny RSS.',
        '«URL del server»: l’indirizzo con cui apri Tiny Tiny RSS (per esempio `https://example.com/tt-rss`).',
        '«Utente o e-mail» e «Password»: quelli del tuo utente.',
      ],
      note: 'Le cartelle si creano e si ordinano nell’interfaccia web di Tiny Tiny RSS.',
    },
    {
      id: 'fever', h: 'API di Fever (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: usa la stessa password dell’API di Google Reader (vedi FreshRSS).',
        'Miniflux: in «Impostazioni» → «Integrazioni» → «Fever», attivala e imposta un utente e una password.',
      ],
      kozue: [
        '«Servizio»: API di Fever.',
        '«URL del server»: in FreshRSS, l’indirizzo che termina con `/api/fever.php`; in Miniflux, con `/fever/`.',
        '«Utente o e-mail» e «Password»: quelli dell’API di Fever.',
      ],
      note: 'Fever permette solo di leggere e segnare: le fonti si aggiungono e si eliminano sul server, e non si può importare un OPML da Kozue. Se il tuo server ha un’altra API, meglio quella.',
    },
  ],
  troubleH: 'Se non si collega',
  trouble: [
    'Kozue ti dice cosa è successo e cosa fare. I casi più frequenti:',
    '**Password non valida:** FreshRSS vuole la password dell’API, non quella del sito; per Nextcloud è meglio una password per le applicazioni (obbligatoria se usi la verifica in due passaggi).',
    '**«Quell’indirizzo non è di…»:** controlla la fine dell’indirizzo (`/api/greader.php`, `/api/fever.php`, `/fever/`). Per Miniflux, senza `/v1`.',
    '**`http://`:** Kozue usa `http://` solo nella tua rete di casa o in Tailscale. Su Internet, l’indirizzo deve essere `https://`.',
    '**Certificato non valido:** scaduto, autofirmato o di un altro nome. Così Kozue non invia la tua password.',
    '**Tailscale o una VPN:** se il tuo server è su Tailscale, controlla che Tailscale sia connesso. Con una VPN come NordVPN, metti Kozue e Tailscale nel suo split tunneling.',
  ],
  youtubeH: "Dirette di YouTube: la chiave dell'API",
  youtube: {
    p: "Kozue può avvisarti quando i tuoi canali YouTube vanno in diretta. Per farlo serve una chiave dell'API di YouTube, gratuita e tua: Kozue non legge le pagine di YouTube, perché i suoi termini non lo permettono. Senza chiave, i canali YouTube che aggiungi a Dirette sono collegamenti alla loro pagina.",
    steps: [
      "Accedi alla [Google Cloud Console](https://console.cloud.google.com/) con il tuo account Google e crea un progetto (per esempio «Kozue»). Non serve una carta.",
      "In «API e servizi» → «Libreria», cerca **YouTube Data API v3** e fai clic su «Abilita».",
      "In «API e servizi» → «Credenziali», fai clic su «Crea credenziali» → «Chiave API» e copia la chiave.",
      "Consigliato: sulla chiave, «Restrizioni API» → «Limita chiave», e scegli solo YouTube Data API v3.",
      "In Kozue: «Impostazioni» → «Lettura» → «Chiave dell'API di YouTube». Incolla la chiave e fai clic su «Salva la chiave».",
    ],
    note: "Google dà 10.000 unità al giorno per progetto, e Kozue ne usa una ogni 50 video che controlla: con 100 canali, circa 4.000 al giorno. Kozue guarda gli ultimi 15 video di ogni canale, quindi può non vedere una diretta continua iniziata mesi fa. Con la chiave puoi anche aggiungere canali con il loro @nome; senza, usa l'ID del canale (su YouTube, «Condividi canale» → «Copia ID canale»). La chiave è salvata cifrata sul tuo PC e viene inviata solo a Google. I nomi dei menu della console possono variare in base alla lingua.",
  },
  faqH: 'Domande frequenti',
  faq: [
    ['Kozue è gratuito?', 'Sì. Gratuito nel Microsoft Store e su GitHub, senza pubblicità né acquisti in-app.'],
    ['Mi serve un account o un server?', 'No. Con «Senza server», Kozue scarica i feed sul tuo PC. Se usi già un servizio di feed, collegalo e leggerai le stesse cose che sul telefono.'],
    ['Si sincronizza con il telefono o con altri PC?', 'Con un servizio, sì: quello che hai letto, i preferiti e le fonti stanno sul server, quindi qualsiasi app collegata a quell’account vede lo stesso. Senza server, tutto resta su questo PC.'],
    ['Quali dati raccoglie Kozue?', 'Nessuno. Niente statistiche né telemetria, e Kozue non invia nulla di sua iniziativa. Gli errori vengono annotati solo sul tuo PC e inviati solo se fai clic su «Invia a GitHub…». Maggiori dettagli nell’[informativa sulla privacy]({privacy}).'],
    ['Dove vengono salvate le mie password?', 'Sul tuo PC, cifrate da Windows. Non ne escono mai, nemmeno nella copia delle impostazioni.'],
    ['Come porto le mie iscrizioni da un altro lettore?', 'Esporta un file OPML dal tuo vecchio lettore. In Kozue, importalo alla fine della configurazione iniziale, o più tardi in «Impostazioni» → «Dati» → «Iscrizioni (OPML)» → «Importa…».'],
    ['Funziona offline?', 'Sì. Con un servizio, Kozue tiene sul PC fino a 1000 articoli non letti e tutti i preferiti, e ciò che segni offline viene inviato appena torna la rete. Senza server, è già tutto sul tuo PC.'],
    ['Come sposto Kozue su un altro PC?', 'In «Impostazioni» → «Dati» → «Impostazioni di Kozue», fai clic su «Esporta…» e, sull’altro PC, su «Importa…». Le password non viaggiano nel file: Kozue te le chiederà. Con un servizio, le tue fonti sono già sul server; senza server, esportale anche come OPML.'],
    ['Che differenza c’è tra la versione dello Store e quella di GitHub?', 'È lo stesso Kozue. Quella dello Store è firmata da Microsoft e si aggiorna da sola. Anche quella di GitHub (l’installer) si aggiorna da sola dalla 0.40.0; si può disattivare in «Impostazioni» → «Dati» → «Cerca aggiornamenti». La versione portable avvisa soltanto che c’è una nuova versione. Possono essere installate insieme: ognuna tiene i suoi dati separati.'],
    ['Windows dice che il programma di installazione non è riconosciuto. È sicuro?', 'Il programma di installazione di GitHub non è ancora firmato, e Windows avvisa con le app nuove non firmate. Fai clic su «Ulteriori informazioni» → «Esegui comunque». Se preferisci evitare l’avviso, installa Kozue dal Microsoft Store.'],
    ['Ha scorciatoie da tastiera?', 'Molte: `j` e `k` per passare da un articolo all’altro, Spazio per avanzare, `m` per letto o non letto, `t` per il testo completo… Premi `?` in Kozue per vederle tutte.'],
    ['Posso cambiare la lingua?', 'Sì, in «Impostazioni» → «Aspetto» → «Lingua». Kozue è in 13 lingue; «Automatica» usa quella di Windows.'],
    ['Cosa mi serve per usarlo?', 'Windows 10 (1809) o successivo, a 64 bit.'],
    ['Ho trovato un errore o ho un’idea. Dove lo segnalo?', 'Su [GitHub](https://github.com/kozue-app/kozue/issues), oppure scrivendo a hello@kozue.app. Se Kozue ha avuto un errore, «Impostazioni» → «Diagnostica» → «Invia a GitHub…» prepara il rapporto, senza i tuoi indirizzi né le tue password, e lo controlli prima di inviarlo.'],
  ],
};
