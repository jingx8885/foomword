import type { Project } from '../types'

export default {
  field: 'decompilation',
  title: ['Recover a hidden formula', '还原积木里的算式', 'ブロックから数式を復元する', 'Recupera la fórmula oculta', '블록 속 수식 복원하기', 'Retrouve la formule cachée'],
  goal: [
    'Turn a row of numbered blocks into a readable formula and check that both give the same answer.',
    '把一排数字积木还原成能读懂的算式，再验证两种写法算出的值是否相同。',
    '数字のブロックの列を読みやすい式に戻し、どちらも同じ答えになるか確かめます。',
    'Convierte una fila de bloques numerados en una fórmula legible y comprueba que ambas dan el mismo resultado.',
    '숫자 블록을 읽기 쉬운 수식으로 바꾸고 두 방식의 계산 결과가 같은지 확인하세요.',
    'Transforme une suite de blocs numérotés en formule lisible et vérifie que le résultat reste le même.',
  ],
  control: ['First number', '第一个数', '最初の数', 'Primer número', '첫 번째 수', 'Premier nombre'],
  cases: [
    { label: '3', expected: ['PUSH 3 PUSH 2 ADD PUSH 4 MUL', '3 2 + 4 ×', '×(+(3,2),4)', '(3 + 2) × 4', 'return 20 ✓'] },
    { label: '5', expected: ['PUSH 5 PUSH 2 ADD PUSH 4 MUL', '5 2 + 4 ×', '×(+(5,2),4)', '(5 + 2) × 4', 'return 28 ✓'] },
    { label: '7', expected: ['PUSH 7 PUSH 2 ADD PUSH 4 MUL', '7 2 + 4 ×', '×(+(7,2),4)', '(7 + 2) × 4', 'return 36 ✓'] },
  ],
  steps: [
    {
      title: ['Read the blocks', '读出积木指令', 'ブロックを読み取る', 'Lee los bloques', '블록 읽기', 'Lis les blocs'],
      task: [
        'Read [1,{input},1,2,2,1,4,3] in our toy language. 1 means PUSH the next number, 2 means ADD and 3 means MUL.',
        '按课堂规则读取 [1,{input},1,2,2,1,4,3]。1 表示 PUSH 下一个数，2 表示 ADD，3 表示 MUL。写出指令序列。',
        '練習用の列 [1,{input},1,2,2,1,4,3] を命令に直して。1 は次の数を PUSH、2 は ADD、3 は MUL とする。',
        'Lee [1,{input},1,2,2,1,4,3] con estas reglas. 1 indica PUSH del número siguiente, 2 indica ADD y 3 indica MUL.',
        '연습용 배열 [1,{input},1,2,2,1,4,3]을 명령어로 바꿔 줘. 1은 다음 수를 PUSH하고 2는 ADD, 3은 MUL이야.',
        'Lis les blocs [1,{input},1,2,2,1,4,3]. Le code 1 indique PUSH du nombre suivant, 2 indique ADD et 3 indique MUL.',
      ],
      terms: [
        ['bytecode', [
          'The classroom calculator stores a whole calculation in eight numbered blocks.',
          '这台课堂计算器把整道算式存成了八块数字积木。',
          '練習用の計算機は、式全体を 8 個の数字ブロックに収めています。',
          'La calculadora de clase guarda todo el cálculo en ocho bloques numerados.',
          '수업용 계산기는 하나의 계산식을 숫자 블록 여덟 개에 담아요.',
          'La calculatrice de la classe stocke tout le calcul dans huit blocs numérotés.',
        ]],
        ['opcode', [
          'Read an action first. Only PUSH takes the next block as a number, so the two adjacent 2s play different roles.',
          '先读动作。只有 PUSH 会取走下一块当数值，所以紧挨着的两个 2，一个是数值，一个是加法指令。',
          '次のブロックを数値として読むのは PUSH だけです。続く二つの 2 は数値と加算命令に分かれます。',
          'Solo PUSH toma el bloque siguiente como valor. De los dos 2 seguidos, uno es un número y el otro indica sumar.',
          'PUSH만 다음 블록을 값으로 읽어요. 연속된 두 개의 2 중 앞은 값이고 뒤는 덧셈 명령이에요.',
          'Seul PUSH lit le bloc suivant comme un nombre. Des deux 2 consécutifs, le premier est une valeur et le second une addition.',
        ]],
      ],
    },
    {
      title: ['Keep the order', '保留运算顺序', '計算順を保つ', 'Conserva el orden', '계산 순서 유지하기', 'Garde l’ordre des opérations'],
      task: [
        'Replace each PUSH with its number, ADD with + and MUL with ×. Keep the tokens in order and separate them with spaces.',
        '把每条 PUSH 换成它携带的数，ADD 换成 +，MUL 换成 ×。保持顺序，用空格分隔。',
        '各 PUSH をその数値に、ADD を + に、MUL を × に置き換え、元の順序で空白区切りにして。',
        'Sustituye cada PUSH por su número, ADD por + y MUL por ×. Conserva el orden y separa los elementos con espacios.',
        'PUSH는 뒤에 붙은 수로, ADD는 +로, MUL은 ×로 바꿔 줘. 순서를 유지하고 공백으로 구분해 줘.',
        'Remplace chaque PUSH par son nombre, ADD par + et MUL par ×. Garde le même ordre et sépare les éléments par des espaces.',
      ],
      terms: [
        ['operand', [
          'The number after PUSH is a value for the calculation. Keep it when you drop the instruction name.',
          'PUSH 后面的数是计算要用的值。去掉指令名时，要把这个数留下。',
          'PUSH に続く数は計算で使う値です。命令名を外しても、この数は残します。',
          'El número que sigue a PUSH participa en el cálculo. Consérvalo al quitar el nombre de la instrucción.',
          'PUSH 뒤의 수는 계산에 쓰이는 값이에요. 명령어 이름을 지울 때 이 수는 남겨요.',
          'Le nombre qui suit PUSH sert au calcul. Conserve ce nombre quand tu retires le nom de la commande.',
        ]],
        ['reverse-polish-notation', [
          'Each sign follows its two inputs. The + appears before 4, so the sum is ready for multiplication.',
          '每个符号都跟在两个输入之后。加号先于 4 出现，表示先求和，再把和拿去乘 4。',
          '演算子は二つの入力の後に置きます。4 の前に + があるので、先に和を求めてから 4 を掛けます。',
          'Cada signo va después de sus dos entradas. El + aparece antes del 4, así que primero se suma y luego se multiplica por 4.',
          '기호는 두 입력 뒤에 와요. +가 4보다 앞에 있으니 먼저 합을 구하고 그 합에 4를 곱해요.',
          'Chaque signe suit ses deux entrées. Le + précède le 4, on calcule donc la somme avant de la multiplier par 4.',
        ]],
      ],
    },
    {
      title: ['Build the tree', '拼出表达式树', '式木を組み立てる', 'Construye el árbol', '수식 트리 만들기', 'Construis l’arbre'],
      task: [
        'Push each number. At a sign, pop the right and then the left branch. Push the new sign(left,right) tree.',
        '遇到数字就入栈。遇到符号时先弹出右分支，再弹出左分支，将新树「符号(左,右)」压回栈。',
        '数をスタックに積み、記号が来たら右、左の順に取り出して、記号(左,右) の木を積み直して。',
        'Apila los números. Ante un signo, saca la rama derecha y luego la izquierda. Apila el nuevo árbol signo(izquierda,derecha).',
        '숫자를 스택에 쌓아 줘. 기호가 나오면 오른쪽, 왼쪽 가지 순으로 꺼내고 기호(왼쪽,오른쪽) 트리를 다시 쌓아 줘.',
        'Empile chaque nombre. À chaque signe, dépile la branche droite puis la gauche. Empile le nouvel arbre signe(gauche,droite).',
      ],
      terms: [
        ['stack-machine', [
          'The stack keeps unfinished work handy. When × arrives, the sum sits just below 4.',
          '栈帮我们暂存中间结果。读到乘号时，栈顶是 4，下面就是刚拼好的加法。',
          '途中の結果をスタックに置きます。× を読むときには 4 のすぐ下に足し算の木があります。',
          'La pila guarda resultados intermedios. Cuando llega ×, el árbol de la suma está justo debajo del 4.',
          '스택은 중간 결과를 보관해요. ×를 읽을 때 맨 위의 4 바로 아래에 덧셈 트리가 있어요.',
          'La pile conserve les résultats intermédiaires. Quand × arrive, l’arbre de la somme se trouve juste sous le 4.',
        ]],
        ['expression-tree', [
          'Keep the addition as a branch of × so you can still see which numbers were added.',
          '把加法整棵子树接到乘号下面，之后还能看出是哪两个数先相加。',
          '足し算を × の枝として残すと、どの二つの数を足したかが後で分かります。',
          'La suma queda como rama de × para poder ver qué dos números se sumaron primero.',
          '덧셈을 × 아래의 가지로 두면 어떤 두 수를 먼저 더했는지 나중에도 알 수 있어요.',
          'Garde l’addition comme branche de × pour retrouver les deux nombres additionnés en premier.',
        ]],
      ],
    },
    {
      title: ['Restore the parentheses', '补回括号', '括弧を戻す', 'Recupera los paréntesis', '괄호 복원하기', 'Rétablis les parenthèses'],
      task: [
        'Print each sign between its branches. Put parentheses around the sum so it still happens first.',
        '把运算符写在左右分支之间，用括号把加法括起来，保证先求和。',
        '左右の枝の間に演算子を書き、足し算が先になるよう和を括弧で囲んで。',
        'Escribe cada signo entre sus dos ramas. Encierra la suma entre paréntesis para que se haga primero.',
        '두 가지 사이에 연산자를 쓰고 덧셈을 먼저 하도록 합을 괄호로 묶어 줘.',
        'Place chaque signe entre ses deux branches. Entoure la somme de parenthèses pour la calculer en premier.',
      ],
      terms: [
        ['infix-notation', [
          'The familiar order puts + between the numbers. Without parentheses, only the 2 would be multiplied by 4.',
          '把加号放在两个数中间，就成了常见的算式。漏掉括号，只有 2 会乘上 4。',
          '数の間に + を置くと見慣れた式になります。括弧がないと 4 を掛けるのは 2 だけです。',
          'Al poner + entre los números obtenemos una fórmula familiar. Sin paréntesis, solo el 2 se multiplicaría por 4.',
          '두 수 사이에 +를 넣어 익숙한 식으로 만들어요. 괄호가 없으면 2에만 4를 곱하게 돼요.',
          'Le + entre les nombres donne une formule familière. Sans parenthèses, seul le 2 serait multiplié par 4.',
        ]],
        ['decompilation', [
          'The tree gives us a readable formula with the same operations even though the blocks lost the original spacing.',
          '积木没有保留原来的排版。借助树的结构，我们仍能写出运算顺序相同的易读算式。',
          '元の空白はブロックに残りませんが、木を使えば同じ順に計算する読みやすい式に戻せます。',
          'Los bloques perdieron el formato original. El árbol permite recuperar una fórmula legible con las mismas operaciones.',
          '블록에는 원래 띄어쓰기가 남지 않아요. 트리를 이용하면 계산 순서가 같은 읽기 쉬운 식을 복원할 수 있어요.',
          'Les blocs ont perdu la mise en page originale. L’arbre permet de retrouver une formule lisible avec les mêmes opérations.',
        ]],
      ],
    },
    {
      title: ['Check the answer', '核对计算结果', '答えを確かめる', 'Comprueba el resultado', '계산 결과 확인하기', 'Vérifie le résultat'],
      task: [
        'Evaluate the tree and run the original blocks separately. Print return, the result and ✓ if both agree.',
        '分别计算表达式树、执行原始积木。输出 return 和计算值，两者一致时加上 ✓。',
        '木と元のブロックを別々に計算して。return と結果を表示し、一致したら ✓ を付けて。',
        'Calcula por separado el árbol y los bloques originales. Muestra return y el resultado. Añade ✓ si coinciden.',
        '트리와 원래 블록을 각각 계산해 줘. return 뒤에 결과를 쓰고 두 값이 같으면 ✓를 붙여 줘.',
        'Calcule séparément l’arbre et les blocs d’origine. Affiche return et le résultat. Ajoute ✓ si les valeurs concordent.',
      ],
      terms: [
        ['constant-folding', [
          'Every leaf is a known number. Replace the sum with its value, then fold the product into one number.',
          '叶节点全是已知数字。先把加法换成它的和，再把乘法也化成一个数。',
          '葉はすべて既知の数です。足し算をその値に置き換え、次に掛け算も一つの数にまとめます。',
          'Todas las hojas son números conocidos. Sustituye la suma por su valor y luego reduce el producto a un solo número.',
          '잎은 모두 정해진 숫자예요. 덧셈을 그 합으로 바꾸고 곱셈도 하나의 수로 줄여요.',
          'Les feuilles sont des nombres connus. Remplace la somme par sa valeur, puis réduis le produit à un nombre.',
        ]],
        ['pseudocode', [
          'A short return line shows the answer. The check mark records that the blocks gave the same value.',
          '用一行 return 表示要返回的答案，旁边的对勾说明原始积木也算出了同一个值。',
          '短い return 行で答えを示します。チェック印はブロックの計算と一致したことを表します。',
          'Una línea con return muestra la respuesta. La marca confirma que los bloques dieron el mismo valor.',
          '한 줄의 return으로 답을 표시해요. 체크 표시는 원래 블록의 계산 결과도 같다는 뜻이에요.',
          'Une ligne avec return indique la réponse. La coche confirme que les blocs donnent la même valeur.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const bytes = [1, Number(input), 1, 2, 2, 1, 4, 3]
    const instructions = []
    const names = ['', 'PUSH', 'ADD', 'MUL']
    for (let offset = 0; offset < bytes.length; offset++) {
      const name = names[bytes[offset]]
      instructions.push(name === 'PUSH' ? `${name} ${bytes[++offset]}` : name)
    }
    const postfix = instructions.map(command => {
      if (command === 'ADD') return '+'
      if (command === 'MUL') return '×'
      return Number(command.split(' ')[1])
    })
    type Tree = number | { operator: string, left: Tree, right: Tree }
    const stack: Tree[] = []
    for (const token of postfix) {
      if (typeof token === 'number') stack.push(token)
      else {
        const [left, right] = stack.splice(-2)
        stack.push({ operator: token, left, right })
      }
    }
    function display(node: Tree, infix: boolean): string {
      if (typeof node === 'number') return String(node)
      const left = display(node.left, infix)
      const right = display(node.right, infix)
      if (!infix) return `${node.operator}(${left},${right})`
      const text = `${left} ${node.operator} ${right}`
      return node === stack[0] ? text : `(${text})`
    }
    function fold(node: Tree): number {
      if (typeof node === 'number') return node
      const left = fold(node.left)
      const right = fold(node.right)
      return node.operator === '+' ? left + right : left * right
    }
    const value = fold(stack[0])
    const numbers: number[] = []
    for (let offset = 0; offset < bytes.length; offset++) {
      const action = bytes[offset]
      if (action === 1) numbers.push(bytes[++offset])
      else {
        const [left, right] = numbers.splice(-2)
        numbers.push(action === 2 ? left + right : left * right)
      }
    }
    return [
      instructions.join(' '),
      postfix.join(' '),
      display(stack[0], false),
      display(stack[0], true),
      `return ${value} ${value === numbers[0] ? '✓' : '✗'}`,
    ]
  },
} satisfies Project
