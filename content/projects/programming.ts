import type { Project } from '../types'

export default {
  field: 'programming',
  title: [
    'Build instant music search', '给曲库做即时搜索', '楽曲の即時検索を作る',
    'Crea un buscador musical instantáneo', '실시간 음악 검색 만들기', 'Créer une recherche musicale instantanée',
  ],
  goal: [
    'Turn a few keystrokes into one search and show the two most played tracks in that genre.',
    '输入曲风，停顿后只查一次，展示该曲风播放量最高的两首歌。',
    'ジャンルを打ち終えたら一度だけ検索し、再生回数の多い上位 2 曲を表示します。',
    'Busca una sola vez al terminar de escribir el género y muestra sus dos temas más escuchados.',
    '장르 입력이 끝나면 한 번만 검색하고 그 장르에서 가장 많이 재생된 두 곡을 보여 줍니다.',
    'Lance une seule recherche à la fin de la saisie du genre et affiche ses deux titres les plus écoutés.',
  ],
  control: ['Genre', '曲风', 'ジャンル', 'Género', '장르', 'Genre'],
  cases: [
    { label: 'LoFi', expected: ['l → lo → lofi', 'lofi @ 320 ms', 'Rain 12 · Moon 42 · Dawn 21', 'Moon · Dawn', '▶ Moon · ▶ Dawn'] },
    { label: 'Jazz', expected: ['j → ja → jazz', 'jazz @ 320 ms', 'Blue 12 · Night 42 · Cafe 21', 'Night · Cafe', '▶ Night · ▶ Cafe'] },
    { label: 'Pop', expected: ['p → po → pop', 'pop @ 320 ms', 'Star 12 · Sun 42 · Glow 21', 'Sun · Glow', '▶ Sun · ▶ Glow'] },
  ],
  steps: [
    {
      title: ['Clean up the input', '整理输入', '入力を整える', 'Limpia la entrada', '입력 정리하기', 'Nettoyer la saisie'],
      task: [
        'Enter a space, then 1, 2 and all letters of {input} at 40 ms intervals. Keep nonblank lowercase queries.',
        '从 0 毫秒起每隔 40 毫秒输入一次，依次为空格、{input} 的首字母、前两个字母和完整词。只保留非空的小写查询。',
        '0 ms から 40 ms ごとに空白、{input} の先頭 1 文字、2 文字、全文を入力し、空白を除いて小文字の検索語を残す。',
        'Desde 0 ms, introduce un espacio y luego 1, 2 y todas las letras de {input} cada 40 ms. Guarda las búsquedas no vacías en minúsculas.',
        '0ms부터 40ms마다 공백, {input}의 첫 글자, 앞 두 글자, 전체 단어를 입력하고 빈 값을 제외한 소문자 검색어를 남겨 줘.',
        'Dès 0 ms, saisis une espace, puis 1, 2 et toutes les lettres de {input} à 40 ms d’intervalle. Garde les requêtes non vides en minuscules.',
      ],
      terms: [
        ['state-management', [
          'Replace the current query on every edit so old letters never get appended twice.',
          '每次编辑都用输入框的完整内容更新查询，避免重复拼接之前的字母。',
          '編集のたびに検索語を入力欄全体で置き換え、前の文字が重複しないようにします。',
          'Sustituye la consulta con cada cambio para evitar que se repitan las letras anteriores.',
          '편집할 때마다 입력창 전체로 검색어를 갱신해 앞 글자가 중복되지 않게 합니다.',
          'Remplace la requête à chaque saisie pour éviter de répéter les lettres déjà tapées.',
        ]],
        ['validation', [
          'Reject a space-only query so it cannot accidentally match the whole library.',
          '拦住只有空格的输入，避免空查询意外匹配整座曲库。',
          '空白だけの検索で全曲がヒットしないように入力を確認します。',
          'Descarta las entradas en blanco para evitar que coincidan con toda la biblioteca.',
          '공백뿐인 입력을 걸러서 의도치 않게 모든 곡이 검색되는 일을 막습니다.',
          'Écarte les requêtes vides pour éviter de sélectionner toute la bibliothèque.',
        ]],
      ],
    },
    {
      title: ['Wait for a pause', '等输入停下来', '入力の切れ目を待つ', 'Espera una pausa', '입력이 멈출 때까지 기다리기', 'Attendre une pause'],
      task: [
        'Wait 200 ms after each edit. Cancel superseded searches and report the query and its send time.',
        '每次编辑后等待 200 毫秒，取消被新输入取代的搜索，返回发出的查询和发送时刻。',
        '編集後に 200 ms 待ち、追加入力があれば前の検索を取り消して、送信する検索語と時刻を返す。',
        'Espera 200 ms tras cada cambio y cancela las búsquedas anteriores. Devuelve la consulta enviada y su instante de envío.',
        '편집 후 200ms를 기다리는 동안 새 입력이 오면 이전 검색을 취소하고 전송된 검색어와 시각을 반환해 줘.',
        'Attends 200 ms après chaque saisie et annule les recherches remplacées. Renvoie la requête envoyée et son instant d’envoi.',
      ],
      terms: [
        ['debounce', [
          'Restart the 200 ms wait with each keystroke so a burst of typing sends just one request.',
          '每次按键都重新计时 200 毫秒，让一串快速输入只触发一次请求。',
          'キーを押すたびに 200 ms を計り直し、連続入力を 1 回のリクエストにまとめます。',
          'Reinicia los 200 ms con cada pulsación para enviar una sola petición al escribir deprisa.',
          '키를 누를 때마다 200ms를 다시 세어 빠르게 입력해도 요청은 한 번만 보냅니다.',
          'Relance les 200 ms à chaque frappe pour regrouper une saisie rapide en une seule requête.',
        ]],
        ['closure', [
          'Let each scheduled callback remember its own query and due time so later edits cannot change them.',
          '让每个待执行的回调记住当时的查询和到期时刻，避免被后续编辑改写。',
          '各コールバックにその時点の検索語と実行予定時刻を覚えさせ、後の編集から守ります。',
          'Cada función pendiente recuerda su consulta y su plazo para que los cambios posteriores no los alteren.',
          '예약한 함수가 당시의 검색어와 실행 시각을 기억해 이후 입력으로 값이 달라지지 않게 합니다.',
          'Chaque rappel garde sa requête et son échéance pour éviter que la suite de la saisie les modifie.',
        ]],
      ],
    },
    {
      title: ['Filter the library', '按曲风筛歌', '曲を絞り込む', 'Filtra la biblioteca', '장르로 곡 필터링하기', 'Filtrer la bibliothèque'],
      task: [
        'Mock a genre search that ignores case and returns each matching title with its play count in library order.',
        '模拟曲风搜索接口，忽略大小写，按曲库原顺序返回匹配的歌名和播放次数。',
        '大文字と小文字を区別しないジャンル検索を模擬し、一致した曲名と再生回数を元の順で返す。',
        'Simula una búsqueda por género sin distinguir mayúsculas. Devuelve los títulos y las reproducciones en el orden original.',
        '대소문자를 구분하지 않는 장르 검색을 모의 실행하고 일치하는 곡 이름과 재생 횟수를 원래 순서대로 반환해 줘.',
        'Simule une recherche par genre sans tenir compte de la casse. Renvoie les titres trouvés et leurs écoutes dans l’ordre initial.',
      ],
      terms: [
        ['api', [
          'Give the search box a single way to request titles and counts so it can work with a different catalog later.',
          '约定输入曲风、返回曲名和播放量的接口，以后更换曲库时搜索框也能照常工作。',
          'ジャンルを渡して曲名と再生回数を受け取る窓口を決め、曲庫が変わっても検索欄を使えるようにします。',
          'Define cómo pedir títulos y reproducciones para poder cambiar de catálogo sin rehacer el buscador.',
          '장르로 곡 이름과 재생 횟수를 요청하는 방식을 정해 나중에 음원을 바꿔도 검색창을 그대로 씁니다.',
          'Définis comment obtenir les titres et leurs écoutes pour changer de catalogue sans refaire la recherche.',
        ]],
        ['higher-order-function', [
          'Pass a genre check to filter so a search for one style skips every unrelated track.',
          '把曲风判断函数传给 filter，让其他风格的歌曲留在结果之外。',
          'ジャンルの判定関数を filter に渡し、別ジャンルの曲を除きます。',
          'Pasa a filter una función que compruebe el género y descarte los temas de otros estilos.',
          '장르 판별 함수를 filter에 전달해 다른 장르의 곡이 결과에 섞이지 않게 합니다.',
          'Passe une fonction à filter pour vérifier le genre et écarter les titres des autres styles.',
        ]],
      ],
    },
    {
      title: ['Pick the top two', '选出热门前两首', '上位 2 曲を選ぶ', 'Elige los dos primeros', '인기곡 두 곡 고르기', 'Choisir les deux premiers titres'],
      task: [
        'Sort matches by play count, highest first. Return the titles on page one with two tracks per page.',
        '将匹配项按播放次数从高到低排序，每页两首，返回第一页的曲名。',
        '検索結果を再生回数の多い順に並べ、1 ページを 2 曲にして最初のページの曲名を返す。',
        'Ordena por reproducciones de mayor a menor. Con dos temas por página, devuelve los títulos de la primera.',
        '검색 결과를 재생 횟수가 많은 순서로 정렬하고 페이지당 두 곡씩 첫 페이지의 곡 이름을 반환해 줘.',
        'Trie les résultats par nombre d’écoutes décroissant et renvoie les titres de la première page à raison de deux par page.',
      ],
      terms: [
        ['sorting', [
          'Rank the full list before slicing it so a popular song near the end still makes the first page.',
          '先排完整个列表，让排在曲库末尾的热门歌也有机会进入首页。',
          '全件を先に並べ替えて、リスト末尾の人気曲も最初のページに出せるようにします。',
          'Ordena todas las coincidencias antes de recortar para no perder un éxito al final de la lista.',
          '먼저 전체 결과를 정렬해 목록 끝에 있던 인기곡도 첫 페이지에 나오게 합니다.',
          'Trie tous les résultats avant la découpe pour inclure les succès placés en fin de liste.',
        ]],
        ['pagination', [
          'Limit the first page to two items so a long list leaves room for the player.',
          '第一页只放两首，给播放器留出位置，避免结果列表占满屏幕。',
          '最初のページを 2 曲に絞り、長い一覧でもプレーヤーの場所を確保します。',
          'Limita la primera página a dos temas para dejar sitio al reproductor.',
          '첫 페이지에 두 곡만 표시해 결과가 많아도 재생기 공간을 확보합니다.',
          'Limite la première page à deux titres pour laisser de la place au lecteur.',
        ]],
      ],
    },
    {
      title: ['Show the play rows', '展示点播列表', '再生リストを表示する', 'Muestra las filas de reproducción', '재생 목록 표시하기', 'Afficher les lignes de lecture'],
      task: [
        'Simulate two loading rows, then replace the changed rows with ▶ and each title from the first page.',
        '模拟两行加载占位，在结果返回后，只把有变化的行换成 ▶ 和第一页对应的歌名。',
        '読み込み中の 2 行を模擬し、変化した行だけを ▶ と最初のページの曲名に置き換える。',
        'Simula dos filas de carga y reemplaza solo las que cambian con ▶ y los títulos de la primera página.',
        '로딩 중인 두 행을 모의 표시하고 바뀐 행만 ▶와 첫 페이지의 해당 곡 이름으로 교체해 줘.',
        'Simule deux lignes en attente puis remplace les lignes modifiées par ▶ et le titre correspondant de la première page.',
      ],
      terms: [
        ['perceived-latency', [
          'Show placeholders as the request starts so listeners know the search is already in progress.',
          '请求一发出就显示占位行，让听众知道搜索已经开始。',
          '送信したらすぐ仮の行を出し、検索が始まったと伝えます。',
          'Muestra filas provisionales al enviar la petición para que el oyente sepa que la búsqueda está en marcha.',
          '요청을 보낼 때 임시 행을 보여 줘 검색이 이미 시작됐음을 알립니다.',
          'Affiche des lignes provisoires dès l’envoi pour montrer que la recherche est en cours.',
        ]],
        ['virtual-dom', [
          'Compare old and new row descriptions so the title changes without rebuilding the search box.',
          '比较新旧列表行的描述，只更新变化的歌名，保留正在使用的搜索框。',
          '新旧の行の記述を比べ、検索欄を作り直さずに曲名だけ更新します。',
          'Compara las filas anteriores y nuevas para actualizar los títulos sin reconstruir el buscador.',
          '이전 행과 새 행의 표현을 비교해 검색창을 다시 만들지 않고 곡 이름만 갱신합니다.',
          'Compare les descriptions des lignes pour mettre à jour les titres sans recréer le champ de recherche.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const edits = [' ', input.slice(0, 1), input.slice(0, 2), input]
      .map((text, index) => ({ query: text.trim().toLowerCase(), time: index * 40 }))
      .filter(edit => edit.query.length > 0)
    const requests = []
    let pending = () => ({ query: '', due: Infinity })
    for (const edit of edits) {
      if (pending().due <= edit.time) requests.push(pending())
      pending = () => ({ query: edit.query, due: edit.time + 200 })
    }
    requests.push(pending())
    const rows = ['…', '…']
    const catalog = [
      { genre: 'LoFi', tracks: ['Rain', 'Moon', 'Dawn'] },
      { genre: 'Jazz', tracks: ['Blue', 'Night', 'Cafe'] },
      { genre: 'Pop', tracks: ['Star', 'Sun', 'Glow'] },
    ].flatMap(group => group.tracks.map((title, index) => ({
      title, genre: group.genre, plays: [12, 42, 21][index],
    })))
    const search = (query: string) => catalog.filter(track => track.genre.toLowerCase() === query)
    const matches = search(requests[0].query)
    const page = [...matches].sort((left, right) => right.plays - left.plays).slice(0, 2)
    page.forEach((track, index) => {
      const next = `▶ ${track.title}`
      if (rows[index] !== next) rows[index] = next
    })
    return [
      edits.map(edit => edit.query).join(' → '),
      requests.map(request => `${request.query} @ ${request.due} ms`).join(' · '),
      matches.map(track => `${track.title} ${track.plays}`).join(' · '),
      page.map(track => track.title).join(' · '),
      rows.join(' · '),
    ]
  },
} satisfies Project
