import type { Phase } from '../types'

export default [
  {
    core: ['prd', 'user-story', 'acceptance-criteria', 'user-flow', 'mvp', 'wireframe'],
    title: ['Define the feature', '明确功能需求', '機能を決める', 'Define la función', '기능 정의하기', 'Définir la fonctionnalité'],
    task: [
      'Map the user’s path and give your coding assistant one sample input and its expected result.',
      '画出用户操作路径，给编程助手一组示例输入和预期结果。',
      'ユーザーの操作手順を図にし、入力例と期待する結果を一組、コーディング支援ツールに渡します。',
      'Dibuja el recorrido del usuario y dale al asistente de programación una entrada de ejemplo y el resultado esperado.',
      '사용자의 작업 흐름을 그리고 코딩 도우미에게 입력 예시와 예상 결과를 한 쌍으로 알려 주세요.',
      'Trace le parcours utilisateur et donne à ton assistant de programmation un exemple d’entrée avec le résultat attendu.',
    ],
  },
  {
    core: ['data-model', 'database-schema', 'primary-key', 'foreign-key', 'crud', 'validation', 'database-index', 'sql-join'],
    title: ['Model the data', '设计数据结构', 'データを設計する', 'Modela los datos', '데이터 설계하기', 'Modéliser les données'],
    task: [
      'Define the fields, reject invalid values, then save a sample record and read it back.',
      '列出字段和校验规则，保存一条有效记录并读回来核对。',
      '項目と入力規則を決め、正しいデータを一件保存して読み戻し、内容を確認します。',
      'Define los campos y sus reglas de validación, guarda un registro válido y léelo para comprobarlo.',
      '필드와 검증 규칙을 정하고 유효한 레코드 하나를 저장한 뒤 다시 읽어 확인하세요.',
      'Définis les champs et leurs règles de validation, puis enregistre une fiche valide et relis-la pour la vérifier.',
    ],
  },
  {
    core: ['function', 'conditional', 'loop', 'assignment', 'array', 'pure-function', 'sorting'],
    title: ['Implement the rules', '实现核心逻辑', '処理を組み立てる', 'Implementa las reglas', '핵심 로직 구현하기', 'Coder les règles'],
    task: [
      'Split the processing rules into functions and trace the sample input through each one.',
      '把处理规则拆成函数，逐个运行并记录示例数据的变化。',
      '処理のルールを関数に分け、それぞれを順に実行して入力例の変化を記録します。',
      'Divide las reglas en funciones y anota cómo cambian los datos de ejemplo al ejecutar cada una.',
      '처리 규칙을 함수로 나누고 차례로 실행하면서 예시 데이터가 어떻게 바뀌는지 기록하세요.',
      'Découpe les règles en fonctions et note comment les données d’exemple évoluent à chaque appel.',
    ],
  },
  {
    core: ['component', 'api', 'state-management', 'http-request', 'routing', 'async-await', 'debounce'],
    title: ['Connect the interface', '接通界面', '画面と処理をつなぐ', 'Conecta la interfaz', '화면 연결하기', 'Relier l’interface'],
    task: [
      'Connect the form to the API so users see loading, success and error states.',
      '把表单接到接口，让用户看到加载中、成功和出错三种状态。',
      'フォームを API につなぎ、読み込み中、成功、エラーの三つの状態を画面に表示します。',
      'Conecta el formulario a la API para que el usuario vea los estados de carga, éxito y error.',
      '폼을 API에 연결해 사용자에게 로딩 중, 성공, 오류의 세 가지 상태를 보여 주세요.',
      'Relie le formulaire à l’API pour afficher les trois états de chargement, de réussite et d’erreur.',
    ],
  },
  {
    core: ['unit-test', 'deployment', 'rollback', 'git', 'ci-cd', 'regression-test', 'monitoring', 'error-handling'],
    title: ['Test and release', '测试与发布', 'テストして公開する', 'Prueba y publica', '테스트하고 배포하기', 'Tester et publier'],
    task: [
      'Test empty inputs, timeouts and duplicate submissions, then repeat the original user path before release.',
      '测试空输入、请求超时和重复提交，发布前再走一遍最初的操作路径。',
      '空入力、タイムアウト、二重送信をテストし、公開前に最初の操作手順をもう一度確認します。',
      'Prueba entradas vacías, tiempos de espera agotados y envíos duplicados, y repite el recorrido inicial antes de publicar.',
      '빈 입력, 시간 초과, 중복 제출을 테스트하고 배포 전에 처음 정한 작업 흐름을 다시 확인하세요.',
      'Teste les entrées vides, les délais dépassés et les envois en double, puis refais le parcours initial avant publication.',
    ],
  },
] satisfies Phase[]
