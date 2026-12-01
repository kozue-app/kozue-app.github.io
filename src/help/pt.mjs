// Ajuda do kozue.app em português (traduzida de es.mjs). Os nomes entre “” são os do app neste idioma.
export default {
  nav: 'Ajuda',
  changes: 'Novidades',
  title: 'Ajuda · Kozue',
  description: 'Como conectar o Kozue ao Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS ou Fever, ou usá-lo sem servidor, e respostas às perguntas frequentes.',
  h1: 'Ajuda',
  toc: 'Nesta página',
  guidesH: 'Conectar o seu serviço',
  guidesIntro: 'Na primeira vez que você abre o Kozue, ele pergunta qual serviço você usa. Para adicionar outra conta depois: o botão “Configurações” no alto da barra lateral e, em seguida, “Conexão” → “Adicionar conta”. Você pode ter várias e alternar entre elas clicando no logo do Kozue.',
  inService: 'No {s}',
  inServer: 'No seu servidor',
  inKozue: 'No Kozue',
  guides: [
    {
      id: 'local', h: 'Sem servidor',
      p: 'O Kozue baixa os seus feeds sozinho e guarda tudo no seu PC. Não é preciso se cadastrar em nada.',
      kozue: [
        'Escolha “Sem servidor” e clique em “Começar sem servidor”.',
        'Adicione fontes com o botão **+** da barra lateral: serve o endereço do feed ou o do site, e o Kozue encontra o feed.',
        'Se você vem de outro leitor, importe suas assinaturas com “Importar OPML…”.',
      ],
      note: 'Tudo funciona, inclusive o texto completo. Só não há sincronização com outros dispositivos: para isso, use um serviço.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Abra “Configurações” → “Chaves de API” e crie uma chave nova (por exemplo, com o nome Kozue).',
        'Copie a chave.',
      ],
      kozue: [
        '“Serviço”: Miniflux.',
        '“URL do servidor”: o endereço com que você abre o Miniflux, sem `/v1` (por exemplo, `https://miniflux.example.com`).',
        '“Chave de API”: a chave que você acabou de copiar.',
      ],
      note: 'Com o Miniflux tudo funciona: texto completo, busca no servidor e sincronização de etiquetas, links e filtros entre os seus PCs.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'Como administrador, em “Administração” → “Autenticação”, permita o acesso à API.',
        'No seu perfil, defina uma senha de API. Ela é diferente da que você usa para entrar no site.',
      ],
      kozue: [
        '“Serviço”: API do Google Reader.',
        '“URL do servidor”: o endereço do seu FreshRSS terminado em `/api/greader.php` (por exemplo, `https://freshrss.example.com/api/greader.php`). O FreshRSS mostra esse endereço no seu perfil.',
        '“Usuário ou e-mail”: seu usuário do FreshRSS. “Senha”: a senha de API.',
      ],
      note: 'O FreshRSS também tem API do Fever (veja abaixo), mas com a do Google Reader você também pode adicionar fontes e pastas.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux e outros com API do Google Reader',
      kozue: [
        '“Serviço”: API do Google Reader.',
        '“URL do servidor”: `https://theoldreader.com` para o The Old Reader ou `https://bazqux.com` para o BazQux.',
        '“Usuário ou e-mail” e “Senha”: os da sua conta.',
      ],
      note: 'O Miniflux também tem essa API: ative-a no Miniflux em “Configurações” → “Integrações” → “Google Reader”, com um usuário e uma senha próprios, e use o endereço do seu Miniflux. Ainda assim, com o Miniflux é melhor a conexão própria dele, que tem mais funções.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Abra “Preferências” → “Desenvolvedor” e crie um app (o nome tanto faz, por exemplo Kozue).',
        'Copie o App ID e a App Key dele.',
        'Se você entra no Inoreader com Google ou Apple, defina antes uma senha para a sua conta: o Kozue entra com e-mail e senha.',
      ],
      kozue: [
        '“Serviço”: Inoreader. A “URL do servidor” pode ficar vazia.',
        '“Usuário ou e-mail” e “Senha”: os da sua conta do Inoreader.',
        '“App ID” e “App Key”: os do seu app.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Instale o app News no seu Nextcloud, se ainda não tiver.',
        'Em “Configurações pessoais” → “Segurança” → “Dispositivos e sessões”, crie uma senha de aplicativo com o nome Kozue.',
      ],
      kozue: [
        '“Serviço”: Nextcloud News.',
        '“URL do servidor”: o endereço principal do seu Nextcloud (por exemplo, `https://nuvem.example.com`).',
        '“Usuário ou e-mail”: seu usuário do Nextcloud. “Senha”: a senha de aplicativo.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '“Serviço”: Feedbin. A “URL do servidor” pode ficar vazia.',
        '“Usuário ou e-mail” e “Senha”: o e-mail e a senha da sua conta do Feedbin.',
      ],
      note: 'O Feedbin oferece texto completo. As etiquetas dele aparecem no Kozue como pastas.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '“Serviço”: NewsBlur. Deixe a “URL do servidor” vazia, a menos que você tenha seu próprio servidor do NewsBlur.',
        '“Usuário ou e-mail” e “Senha”: os da sua conta do NewsBlur.',
      ],
      note: 'O NewsBlur oferece texto completo.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'Em “Preferências”, ative o acesso à API e salve.',
      ],
      kozue: [
        '“Serviço”: Tiny Tiny RSS.',
        '“URL do servidor”: o endereço com que você abre o Tiny Tiny RSS (por exemplo, `https://example.com/tt-rss`).',
        '“Usuário ou e-mail” e “Senha”: os do seu usuário.',
      ],
      note: 'As pastas são criadas e organizadas na interface web do Tiny Tiny RSS.',
    },
    {
      id: 'fever', h: 'API do Fever (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: use a mesma senha de API do Google Reader (veja FreshRSS).',
        'Miniflux: em “Configurações” → “Integrações” → “Fever”, ative-a e defina um usuário e uma senha.',
      ],
      kozue: [
        '“Serviço”: API do Fever.',
        '“URL do servidor”: no FreshRSS, o endereço terminado em `/api/fever.php`; no Miniflux, em `/fever/`.',
        '“Usuário ou e-mail” e “Senha”: os da API do Fever.',
      ],
      note: 'O Fever só permite ler e marcar: as fontes são adicionadas e removidas no servidor, e não dá para importar um OPML pelo Kozue. Se o seu servidor tiver outra API, prefira essa.',
    },
  ],
  troubleH: 'Se não conectar',
  trouble: [
    'O Kozue diz o que aconteceu e o que fazer. Os casos mais comuns:',
    '**Senha inválida:** no FreshRSS vai a senha de API, não a do site; no Nextcloud, melhor uma senha de aplicativo (obrigatória se você usa a verificação em duas etapas).',
    '**“Esse endereço não é de…”:** confira o final do endereço (`/api/greader.php`, `/api/fever.php`, `/fever/`). No Miniflux, sem `/v1`.',
    '**`http://`:** o Kozue só usa `http://` dentro da sua rede local ou do Tailscale. Na internet, o endereço precisa ser `https://`.',
    '**Certificado inválido:** expirado, autoassinado ou de outro nome. Assim o Kozue não envia a sua senha.',
    '**Tailscale ou uma VPN:** se o seu servidor está no Tailscale, verifique se o Tailscale está conectado. Com uma VPN como a NordVPN, coloque o Kozue e o Tailscale no split tunneling dela.',
  ],
  youtubeH: "Diretos do YouTube: a chave da API",
  youtube: {
    p: "O Kozue pode avisar-te quando os teus canais do YouTube entram em direto. Para isso precisa de uma chave da API do YouTube, gratuita e tua: o Kozue não lê as páginas do YouTube, porque os termos não o permitem. Sem chave, os canais do YouTube que adicionas a Ao vivo são atalhos para a sua página.",
    steps: [
      "Entra na [Google Cloud Console](https://console.cloud.google.com/) com a tua conta Google e cria um projeto (por exemplo, «Kozue»). Não é preciso cartão.",
      "Em «APIs e serviços» → «Biblioteca», procura **YouTube Data API v3** e clica em «Ativar».",
      "Em «APIs e serviços» → «Credenciais», clica em «Criar credenciais» → «Chave de API» e copia a chave.",
      "Recomendado: nessa chave, «Restrições de API» → «Restringir chave», e escolhe só YouTube Data API v3.",
      "No Kozue: «Configurações» → «Leitura» → «Chave da API do YouTube». Cola a chave e clica em «Guardar a chave».",
    ],
    note: "A Google dá 10 000 unidades por dia e por projeto, e o Kozue gasta uma por cada 50 vídeos que consulta: com 100 canais, cerca de 4000 por dia. O Kozue vê os últimos 15 vídeos de cada canal, por isso pode não ver um direto contínuo que começou há meses. Com a chave também podes adicionar canais pelo @nome; sem ela, usa o ID do canal (no YouTube, «Compartilhar canal» → «Copiar ID do canal»). A chave fica cifrada no teu PC e só é enviada à Google. Os nomes dos menus da consola podem variar conforme o idioma.",
  },
  faqH: 'Perguntas frequentes',
  faq: [
    ['O Kozue é gratuito?', 'Sim. Gratuito na Microsoft Store e no GitHub, sem anúncios nem compras no app.'],
    ['Preciso de uma conta ou de um servidor?', 'Não. Com “Sem servidor”, o Kozue baixa os feeds no seu PC. Se você já usa um serviço de feeds, conecte-o e vai ler o mesmo que no celular.'],
    ['Sincroniza com o celular ou com outros PCs?', 'Com um serviço, sim: o que você leu, os favoritos e as fontes ficam no servidor, então qualquer app conectado a essa conta vê o mesmo. Sem servidor, tudo fica neste PC.'],
    ['Que dados o Kozue coleta?', 'Nenhum. Não há estatísticas nem telemetria, e o Kozue não envia nada por conta própria. Os erros são registrados só no seu PC e só são enviados se você clicar em “Enviar ao GitHub…”. Mais na [política de privacidade]({privacy}).'],
    ['Onde ficam as minhas senhas?', 'No seu PC, criptografadas pelo Windows. Elas nunca saem dele, nem mesmo na cópia das configurações.'],
    ['Como trago as minhas assinaturas de outro leitor?', 'Exporte um arquivo OPML no seu leitor anterior. No Kozue, importe-o no fim do assistente, ou depois em “Configurações” → “Dados” → “Assinaturas (OPML)” → “Importar…”.'],
    ['Funciona sem conexão?', 'Sim. Com um serviço, o Kozue guarda no PC até 1000 artigos não lidos e todos os favoritos, e o que você marcar sem conexão é enviado quando a rede volta. Sem servidor, tudo já está no seu PC.'],
    ['Como passo o Kozue para outro PC?', 'Em “Configurações” → “Dados” → “Configurações do Kozue”, clique em “Exportar…” e, no outro PC, em “Importar…”. As senhas não vão no arquivo: o Kozue vai pedi-las. Com um serviço, suas fontes já estão no servidor; sem servidor, exporte-as também como OPML.'],
    ['Qual a diferença entre a versão da Store e a do GitHub?', 'É o mesmo Kozue. A da Store é assinada pela Microsoft e se atualiza sozinha. A do GitHub (o instalador) também se atualiza sozinha desde a 0.40.0; dá para desativar em «Configurações» → «Dados» → «Procurar atualizações». A versão portátil só avisa que há uma versão nova. As duas podem ficar instaladas ao mesmo tempo: cada uma guarda seus dados separadamente.'],
    ['O Windows diz que o instalador não é reconhecido. É seguro?', 'O instalador do GitHub ainda não é assinado, e o Windows avisa sobre apps novos sem assinatura. Clique em “Mais informações” → “Executar assim mesmo”. Se preferir evitar o aviso, instale o Kozue pela Microsoft Store.'],
    ['Tem atalhos de teclado?', 'Muitos: `j` e `k` para passar de um artigo a outro, Espaço para avançar, `m` para lido ou não lido, `t` para o texto completo… Pressione `?` no Kozue para ver todos.'],
    ['Posso mudar o idioma?', 'Sim, em “Configurações” → “Aparência” → “Idioma”. O Kozue está em 13 idiomas; “Automático” usa o do Windows.'],
    ['Do que eu preciso para usá-lo?', 'Windows 10 (1809) ou posterior, de 64 bits.'],
    ['Encontrei um erro ou tenho uma ideia. Onde eu conto?', 'No [GitHub](https://github.com/kozue-app/kozue/issues), ou escrevendo para hello@kozue.app. Se o Kozue teve um erro, “Configurações” → “Diagnóstico” → “Enviar ao GitHub…” prepara o relatório, sem os seus endereços nem senhas, e você o revisa antes de enviar.'],
  ],
};
