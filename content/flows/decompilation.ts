import type { Phase } from '../types'

export default [
  {
    core: ['bytecode', 'opcode', 'operand', 'disassembly', 'stack-machine'],
    title: ['Read the blocks', '读懂积木', 'ブロックを読む', 'Lee los bloques', '블록 읽기', 'Lire les blocs'],
    task: [
      'Label the numbers and operations on the classroom blocks, then calculate a reference result by hand.',
      '标出课堂算术积木上的数字和运算，手算一遍，记下结果供最后核对。',
      '教材の算数ブロックにある数と演算を区別し、最後に照合するため手計算の結果を記録します。',
      'Distingue los números y las operaciones de los bloques de clase y anota el resultado calculado a mano.',
      '수업용 산술 블록에서 숫자와 연산을 구분하고 나중에 대조할 수 있도록 손으로 계산한 값을 적으세요.',
      'Repère les nombres et les opérations sur les blocs de la classe et note le résultat du calcul à la main.',
    ],
  },
  {
    core: ['expression-tree', 'abstract-syntax-tree', 'intermediate-representation', 'infix-notation', 'symbol-table', 'three-address-code'],
    title: ['Draw the expression', '画出算式树', '式を木にする', 'Dibuja la expresión', '수식 트리 그리기', 'Dessiner l’expression'],
    task: [
      'Place each operation above its inputs to draw a tree showing which calculation comes first.',
      '把每个运算符放在它的输入上方，画出能看清运算顺序的树。',
      '演算記号をそれぞれの入力の上に置き、計算の順番がわかる木を描きます。',
      'Coloca cada operación encima de sus entradas y dibuja un árbol que muestre el orden de cálculo.',
      '각 연산자를 입력값 위에 놓아 계산 순서가 보이는 트리를 그리세요.',
      'Place chaque opérateur au-dessus de ses entrées et dessine un arbre qui montre l’ordre des calculs.',
    ],
  },
  {
    core: ['basic-block', 'conditional-branch', 'control-flow-graph', 'call-graph', 'short-circuit-evaluation'],
    title: ['Map the branches', '标出分支', '分岐を図にする', 'Traza las ramas', '분기 그리기', 'Tracer les branches'],
    task: [
      'Add a condition block and trace both possible paths to the point where they rejoin.',
      '加入一块条件积木，用两种颜色画出两条路径，标明它们在哪里汇合。',
      '条件ブロックを一つ加え、二つの経路を色分けして合流点までたどります。',
      'Añade un bloque de condición y traza los dos caminos con colores distintos hasta que vuelvan a unirse.',
      '조건 블록을 하나 추가하고 두 경로가 다시 만나는 지점까지 서로 다른 색으로 그리세요.',
      'Ajoute un bloc de condition et trace les deux chemins en deux couleurs jusqu’à leur point de rencontre.',
    ],
  },
  {
    core: ['local-variable', 'data-flow-analysis', 'type-recovery', 'function-signature', 'def-use-chain'],
    title: ['Trace the values', '追踪中间值', '値をたどる', 'Sigue los valores', '중간값 추적하기', 'Suivre les valeurs'],
    task: [
      'Name each intermediate result and mark which value reaches the next operation from each branch.',
      '给每个中间结果起名，标出每条分支把哪个值交给下一步运算。',
      '途中の結果に名前を付け、各分岐からどの値が次の演算に渡るかを示します。',
      'Nombra cada resultado intermedio e indica qué valor aporta cada rama a la siguiente operación.',
      '중간 결과마다 이름을 붙이고 각 분기에서 다음 연산에 어떤 값을 넘기는지 표시하세요.',
      'Nomme chaque résultat intermédiaire et indique quelle valeur chaque branche transmet à l’opération suivante.',
    ],
  },
  {
    core: ['pseudocode', 'decompilation', 'equivalence-check', 'constant-folding', 'dead-code-elimination'],
    title: ['Simplify and verify', '化简并核对', '簡略化して確かめる', 'Simplifica y comprueba', '단순화하고 검증하기', 'Simplifier et vérifier'],
    task: [
      'Write the simplified calculation as pseudocode and check both branches against the original blocks by hand.',
      '把化简后的算式写成伪代码，两条分支各取一个输入，与积木手算结果核对。',
      '簡略化した式を疑似コードで書き、各分岐で一例ずつブロックの手計算と照合します。',
      'Escribe el cálculo simplificado en pseudocódigo y verifica cada rama con un ejemplo resuelto a mano con los bloques.',
      '간단히 정리한 식을 의사 코드로 적고 분기마다 입력 하나를 골라 블록으로 직접 계산한 결과와 비교하세요.',
      'Écris le calcul simplifié en pseudocode et vérifie chaque branche avec un exemple calculé à la main sur les blocs.',
    ],
  },
] satisfies Phase[]
