// kozue.app 도움말 (한국어, es.mjs에서 번역). ‘’ 안의 이름은 이 언어로 된 앱의 이름입니다.
export default {
  nav: '도움말',
  changes: '새로운 기능',
  title: '도움말 · Kozue',
  description: 'Kozue를 Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS, Fever에 연결하는 방법, 서버 없이 쓰는 방법, 자주 묻는 질문에 대한 답.',
  h1: '도움말',
  toc: '이 페이지의 내용',
  guidesH: '서비스 연결하기',
  guidesIntro: 'Kozue를 처음 열면 어떤 서비스를 쓰는지 묻습니다. 나중에 다른 계정을 추가하려면 사이드바 위쪽의 ‘설정’ 버튼을 누른 뒤 ‘연결’ → ‘계정 추가’를 선택하세요. 계정은 여러 개 둘 수 있고, Kozue 로고를 클릭해 전환할 수 있습니다.',
  inService: '{s}에서',
  inServer: '서버에서',
  inKozue: 'Kozue에서',
  guides: [
    {
      id: 'local', h: '서버 없음',
      p: 'Kozue가 직접 피드를 내려받아 모든 것을 PC에 저장합니다. 어디에도 가입할 필요가 없습니다.',
      kozue: [
        '‘서버 없음’을 고르고 ‘서버 없이 시작’을 누르세요.',
        '사이드바의 **+** 버튼으로 피드를 추가하세요. 피드 주소나 웹사이트 주소 모두 되며, Kozue가 피드를 찾아냅니다.',
        '다른 리더에서 옮겨 왔다면 ‘OPML 가져오기…’로 구독을 가져오세요.',
      ],
      note: '전문 보기까지 모든 기능이 됩니다. 다른 기기와의 동기화만 없습니다. 동기화가 필요하면 서비스를 쓰세요.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        '‘설정’ → ‘API 키’를 열고 새 키를 만드세요(예: 이름을 Kozue로).',
        '키를 복사하세요.',
      ],
      kozue: [
        '‘서비스’: Miniflux.',
        '‘서버 URL’: Miniflux를 여는 주소, `/v1` 없이(예: `https://miniflux.example.com`).',
        '‘API 키’: 방금 복사한 키.',
      ],
      note: 'Miniflux라면 모든 기능이 됩니다. 전문 보기, 서버 검색, PC 간 태그·링크·필터 동기화까지.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        '관리자로 ‘관리’ → ‘인증’에서 API 접근을 허용하세요.',
        '프로필에서 API 비밀번호를 설정하세요. 웹에 로그인하는 비밀번호와는 다릅니다.',
      ],
      kozue: [
        '‘서비스’: Google Reader API.',
        '‘서버 URL’: FreshRSS 주소 끝에 `/api/greader.php`를 붙인 것(예: `https://freshrss.example.com/api/greader.php`). FreshRSS 프로필에 표시됩니다.',
        '‘사용자 이름 또는 이메일’: FreshRSS 사용자 이름. ‘비밀번호’: API 비밀번호.',
      ],
      note: 'FreshRSS에는 Fever API도 있지만(아래 참고), Google Reader API로는 피드와 폴더도 추가할 수 있습니다.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux 등 Google Reader API 서비스',
      kozue: [
        '‘서비스’: Google Reader API.',
        '‘서버 URL’: The Old Reader는 `https://theoldreader.com`, BazQux는 `https://bazqux.com`.',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: 계정의 것.',
      ],
      note: 'Miniflux에도 이 API가 있습니다. Miniflux의 ‘설정’ → ‘통합’ → ‘Google Reader’에서 전용 사용자 이름과 비밀번호로 켜고, Miniflux 주소를 쓰세요. 그래도 Miniflux라면 기능이 더 많은 자체 연결이 낫습니다.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        '‘환경설정’ → ‘개발자’를 열고 앱을 만드세요(이름은 아무거나, 예: Kozue).',
        '그 앱의 App ID와 App Key를 복사하세요.',
        'Inoreader에 Google이나 Apple로 로그인한다면 먼저 계정 비밀번호를 설정하세요. Kozue는 이메일과 비밀번호로 로그인합니다.',
      ],
      kozue: [
        '‘서비스’: Inoreader. ‘서버 URL’은 비워 둬도 됩니다.',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: Inoreader 계정의 것.',
        '‘App ID’와 ‘App Key’: 만든 앱의 것.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        '아직 없다면 Nextcloud에 News 앱을 설치하세요.',
        '‘개인 설정’ → ‘보안’ → ‘기기 및 세션’에서 이름이 Kozue인 앱 비밀번호를 만드세요.',
      ],
      kozue: [
        '‘서비스’: Nextcloud News.',
        '‘서버 URL’: Nextcloud의 기본 주소(예: `https://cloud.example.com`).',
        '‘사용자 이름 또는 이메일’: Nextcloud 사용자 이름. ‘비밀번호’: 앱 비밀번호.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '‘서비스’: Feedbin. ‘서버 URL’은 비워 둬도 됩니다.',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: Feedbin 계정의 이메일과 비밀번호.',
      ],
      note: 'Feedbin은 전문 보기를 제공합니다. 태그는 Kozue에서 폴더로 보입니다.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '‘서비스’: NewsBlur. 자체 NewsBlur 서버가 없다면 ‘서버 URL’은 비워 두세요.',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: NewsBlur 계정의 것.',
      ],
      note: 'NewsBlur는 전문 보기를 제공합니다.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        '‘환경설정’에서 API 접근을 켜고 저장하세요.',
      ],
      kozue: [
        '‘서비스’: Tiny Tiny RSS.',
        '‘서버 URL’: Tiny Tiny RSS를 여는 주소(예: `https://example.com/tt-rss`).',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: 사용자의 것.',
      ],
      note: '폴더는 Tiny Tiny RSS 웹 화면에서 만들고 정리합니다.',
    },
    {
      id: 'fever', h: 'Fever API (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: Google Reader API와 같은 API 비밀번호를 쓰세요(FreshRSS 참고).',
        'Miniflux: ‘설정’ → ‘통합’ → ‘Fever’에서 켜고 사용자 이름과 비밀번호를 설정하세요.',
      ],
      kozue: [
        '‘서비스’: Fever API.',
        '‘서버 URL’: FreshRSS는 `/api/fever.php`로, Miniflux는 `/fever/`로 끝나는 주소.',
        '‘사용자 이름 또는 이메일’과 ‘비밀번호’: Fever API의 것.',
      ],
      note: 'Fever로는 읽기와 표시만 할 수 있습니다. 피드는 서버에서 추가하고 삭제하며, Kozue에서 OPML을 가져올 수도 없습니다. 서버에 다른 API가 있다면 그쪽을 쓰세요.',
    },
  ],
  troubleH: '연결되지 않을 때',
  trouble: [
    'Kozue가 무슨 일이 있었고 어떻게 하면 되는지 알려 줍니다. 가장 흔한 경우:',
    '**비밀번호가 올바르지 않음:** FreshRSS는 웹 비밀번호가 아니라 API 비밀번호가 필요합니다. Nextcloud는 앱 비밀번호가 좋습니다(2단계 인증을 쓴다면 필수).',
    '**‘그 주소는 …의 주소가 아닙니다’:** 주소 끝(`/api/greader.php`, `/api/fever.php`, `/fever/`)을 확인하세요. Miniflux는 `/v1` 없이.',
    '**`http://`:** Kozue는 집 안 네트워크나 Tailscale 안에서만 `http://`를 씁니다. 인터넷에서는 주소가 `https://`여야 합니다.',
    '**인증서가 올바르지 않음:** 만료됐거나 자체 서명됐거나 다른 이름의 인증서입니다. 이럴 때 Kozue는 비밀번호를 보내지 않습니다.',
    '**Tailscale이나 VPN:** 서버가 Tailscale에 있다면 Tailscale이 연결돼 있는지 확인하세요. NordVPN 같은 VPN을 쓴다면 Kozue와 Tailscale을 그 VPN의 스플릿 터널링에 추가하세요.',
  ],
  youtubeH: "YouTube 라이브: API 키",
  youtube: {
    p: "Kozue는 YouTube 채널이 라이브를 시작하면 알려 줄 수 있습니다. 이를 위해 무료이며 본인 소유인 YouTube API 키가 필요합니다. YouTube 약관이 허용하지 않기 때문에 Kozue는 YouTube 페이지를 읽지 않습니다. 키가 없으면 라이브에 추가한 YouTube 채널은 해당 페이지로 가는 바로 가기입니다.",
    steps: [
      "Google 계정으로 [Google Cloud Console](https://console.cloud.google.com/)에 로그인하고 프로젝트를 만듭니다(예: «Kozue»). 카드는 필요 없습니다.",
      "«API 및 서비스» → «라이브러리»에서 **YouTube Data API v3**를 검색하고 «사용»을 클릭합니다.",
      "«API 및 서비스» → «사용자 인증 정보»에서 «사용자 인증 정보 만들기» → «API 키»를 클릭하고 키를 복사합니다.",
      "권장: 그 키에서 «API 제한사항» → «키 제한»을 선택하고 YouTube Data API v3만 고릅니다.",
      "Kozue에서: «설정» → «읽기» → «YouTube API 키». 키를 붙여 넣고 «키 저장»을 클릭합니다.",
    ],
    note: "Google은 프로젝트마다 하루 10,000단위를 주고, Kozue는 동영상 50개를 확인할 때마다 1단위를 씁니다. 채널 100개면 하루 약 4,000단위입니다. Kozue는 채널마다 최근 동영상 15개를 확인하므로 몇 달 전에 시작한 24시간 라이브는 놓칠 수 있습니다. 키가 있으면 채널을 @핸들로도 추가할 수 있고, 없으면 채널 ID를 쓰세요(YouTube에서 «채널 공유» → «채널 ID 복사»). 키는 PC에 암호화되어 저장되고 Google에만 전송됩니다. 콘솔 메뉴 이름은 언어에 따라 다를 수 있습니다.",
  },
  faqH: '자주 묻는 질문',
  faq: [
    ['Kozue는 무료인가요?', '네. Microsoft Store와 GitHub에서 무료이며, 광고도 앱 내 구매도 없습니다.'],
    ['계정이나 서버가 필요한가요?', '아니요. ‘서버 없음’을 고르면 Kozue가 피드를 PC로 내려받습니다. 이미 피드 서비스를 쓴다면 연결해서 휴대폰과 같은 내용을 읽을 수 있습니다.'],
    ['휴대폰이나 다른 PC와 동기화되나요?', '서비스를 쓰면 됩니다. 읽은 글, 즐겨찾기, 피드가 서버에 있으니 그 계정에 연결된 앱이라면 어디서나 같은 내용이 보입니다. 서버 없이 쓰면 모든 것이 이 PC에만 남습니다.'],
    ['Kozue는 어떤 데이터를 수집하나요?', '아무것도 수집하지 않습니다. 통계도 원격 측정도 없고, Kozue가 스스로 무언가를 보내지 않습니다. 오류는 PC에만 기록되며, ‘GitHub로 보내기…’를 눌렀을 때만 전송됩니다. 자세한 내용은 [개인정보 처리방침]({privacy})을 보세요.'],
    ['비밀번호는 어디에 저장되나요?', 'PC에 Windows가 암호화해서 저장합니다. 설정 백업에도 들어가지 않으며 PC 밖으로 나가지 않습니다.'],
    ['다른 리더의 구독을 옮기려면?', '이전 리더에서 OPML 파일을 내보내세요. Kozue에서는 처음 설정 마지막에 가져오거나, 나중에 ‘설정’ → ‘데이터’ → ‘구독 (OPML)’ → ‘가져오기…’에서 가져오면 됩니다.'],
    ['오프라인에서도 되나요?', '네. 서비스를 쓰면 Kozue가 읽지 않은 글 최대 1000개와 즐겨찾기 전부를 PC에 저장하고, 오프라인에서 표시한 것은 네트워크가 돌아오면 자동으로 보냅니다. 서버 없이 쓰면 모든 것이 이미 PC에 있습니다.'],
    ['Kozue를 다른 PC로 옮기려면?', '‘설정’ → ‘데이터’ → ‘Kozue 설정’에서 ‘내보내기…’를 누르고, 다른 PC에서 ‘가져오기…’를 누르세요. 비밀번호는 파일에 들어가지 않으므로 Kozue가 다시 물어봅니다. 서비스를 쓴다면 피드는 이미 서버에 있고, 서버 없이 쓴다면 피드도 OPML로 내보내세요.'],
    ['Store 버전과 GitHub 버전은 무엇이 다른가요?', '같은 Kozue입니다. Store 버전은 Microsoft가 서명했고 자동으로 업데이트됩니다. GitHub 버전(설치 프로그램)도 0.40.0부터 자동으로 업데이트되며, «설정» → «데이터» → «업데이트 확인»에서 끌 수 있습니다. 포터블 버전은 새 버전이 있다고 알려 주기만 합니다. 둘 다 동시에 설치할 수 있으며, 데이터는 각자 따로 저장합니다.'],
    ['Windows가 설치 프로그램을 인식할 수 없다고 합니다. 안전한가요?', 'GitHub의 설치 프로그램은 아직 서명되지 않았고, Windows는 서명 없는 새 앱에 경고를 띄웁니다. ‘추가 정보’ → ‘실행’을 누르세요. 경고를 피하고 싶다면 Microsoft Store에서 Kozue를 설치하세요.'],
    ['키보드 단축키가 있나요?', '많습니다. `j`와 `k`로 글 이동, 스페이스로 앞으로, `m`으로 읽음·읽지 않음, `t`로 전문 보기… Kozue에서 `?`를 누르면 전부 볼 수 있습니다.'],
    ['언어를 바꿀 수 있나요?', '네, ‘설정’ → ‘모양’ → ‘언어’에서 바꿀 수 있습니다. Kozue는 13개 언어를 지원하며, ‘자동’은 Windows 언어를 씁니다.'],
    ['쓰려면 무엇이 필요한가요?', 'Windows 10(1809) 이상, 64비트.'],
    ['오류를 발견했거나 아이디어가 있어요. 어디에 알리면 되나요?', '[GitHub](https://github.com/kozue-app/kozue/issues)나 hello@kozue.app으로 보내 주세요. Kozue에서 오류가 났다면 ‘설정’ → ‘진단’ → ‘GitHub로 보내기…’가 주소와 비밀번호를 뺀 보고서를 준비하고, 보내기 전에 직접 확인할 수 있습니다.'],
  ],
};
