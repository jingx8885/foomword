import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 13,
  order: 35,
  en: {
    name: "Lazy Loading",
    meaning: "Postpone loading a resource until the user actually needs it.",
    prompt: "The {target} gallery downloads every image on entry. Load visible thumbnails first, defer the rest until they enter view and reserve their dimensions to avoid jumps.",
    task: "Simulate lazy loading for images starting at 100, 400 and 900 px and return the positions loaded in the viewport [0,600)",
  },
  zh: {
    name: "懒加载",
    meaning: "只在用户真正需要某个资源时才加载它。",
    prompt: "{target} 相册一打开就下载全部图片。先加载可见缩略图，其他等进入视口再请求，预留尺寸避免页面跳动。",
    task: "图片顶部为 100、400、900 像素，按顶部位置模拟懒加载，返回视口 [0,600) 内加载的位置",
  },
  ja: {
    name: "遅延読み込み",
    meaning: "利用者が実際に必要とするまで読み込みを遅らせます。",
    prompt: "{target} で表示中の画像だけ先に読み込み、残りは領域を確保して遅延読込してください。",
    task: "画像の上端が 100、400、900 px のとき、表示領域 [0,600) に上端が入る画像だけを読み込み、その位置を返す",
  },
  es: {
    name: "Carga diferida",
    meaning: "Retrasa la carga de cada recurso hasta que el usuario lo necesite.",
    prompt: "Carga primero las miniaturas visibles en {target} y reserva espacio para las diferidas.",
    task: "Simula la carga diferida de imágenes que empiezan en 100, 400 y 900 px y devuelve las posiciones que empiezan en la vista [0,600)",
  },
  ko: {
    name: "지연 로딩",
    meaning: "사용자가 리소스를 필요로 하는 시점까지 로딩을 미룹니다.",
    prompt: "{target} 갤러리에서 보이는 이미지만 먼저 불러오고 나머지는 공간을 확보해 지연 로드해 주세요.",
    task: "이미지 상단이 100, 400, 900px일 때 상단이 화면 [0,600) 안에 있는 이미지만 불러오고 해당 위치를 반환해 줘",
  },
  fr: {
    name: "Chargement différé",
    meaning: "Reporte le chargement d’une ressource jusqu’au moment où elle est utile.",
    prompt: "En {target} charge d’abord les vignettes visibles et réserve la taille des images différées.",
    task: "Simule le chargement différé d’images dont le haut est à 100, 400 et 900 px et renvoie les positions situées dans la zone visible [0,600)",
  },
  tags: "JavaScript HTML React Vue IntersectionObserver image performance frontend",
  related: ['perceived-latency', 'optimistic-ui', 'server-side-rendering'],
  demo: () => {
    const positions = [100, 400, 900]
    return positions.filter(top => top >= 0 && top < 600)
  },
  expected: [100, 400],
} satisfies WordDefinition
