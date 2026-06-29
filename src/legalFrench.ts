export type LetterKind = 'communication' | 'delivery' | 'boundary' | 'clarification' | 'generic'

export type GeneratedLetter = {
  id: string
  title: string
  body: string
  kind: LetterKind
}

const keywordGroups: Record<LetterKind, string[]> = {
  communication: ['不回', '回消息', '装死', '已读', '消息', '回复', '看见'],
  delivery: ['合作', '项目', '交付', '活', '方案', '需求', '进度', '截止'],
  boundary: ['别烦', '打扰', '联系', '骚扰', '一直找', '别再'],
  clarification: ['道歉', '解释', '说清楚', '为什么', '说明', '交代'],
  generic: [],
}

const heatedTerms = [
  '傻逼',
  '神经病',
  '滚',
  '有病',
  '垃圾',
  '混蛋',
  '闭嘴',
  '烦死',
]

function containsAny(value: string, keywords: string[]) {
  return keywords.some((keyword) => value.includes(keyword))
}

function makeLetterId() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const serial = String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')

  return `情绪函字第 ${year}-${month}${day}-${serial} 号`
}

function summarize(input: string) {
  const compact = input
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[！？?!。.,，、；;：:（）()【】\[\]"“”'‘’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const cooled = heatedTerms.reduce(
    (text, term) => text.replace(new RegExp(term, 'g'), '相关不当表述'),
    compact,
  )

  if (!cooled) {
    return '相关沟通事项'
  }

  return cooled.length > 18 ? `${cooled.slice(0, 18)}...` : cooled
}

function buildLetter(kind: LetterKind, input: string): GeneratedLetter {
  const topic = summarize(input)
  const id = makeLetterId()

  const templates: Record<LetterKind, Omit<GeneratedLetter, 'id' | 'kind'>> = {
    communication: {
      title: '关于贵方相关沟通回应事项的提示函',
      body: `贵方：\n\n鉴于双方近期围绕“${topic}”的相关沟通存在回应不明、节奏迟延或信息落空等情形，已对我方造成一定沟通成本。现就有关事项提示如下：\n\n一、请贵方正视相关沟通内容，并于合理期限内作出明确、完整且可理解的回应；\n二、请贵方避免继续采取回避、拖延、含糊或其他增加沟通成本的处理方式；\n三、我方保留根据实际情况调整后续沟通方式、沟通频率及沟通边界之权利。\n\n本函仅用于表达方式转换，不代表任何正式法律意见。\n\n特此函告。`,
    },
    delivery: {
      title: '关于贵方相关履行及交付事项的提示函',
      body: `贵方：\n\n鉴于双方近期围绕“${topic}”的相关事项尚存在进度不明、标准不清或交付安排未充分确认等情况，已对我方后续安排造成一定影响。现就有关事项提示如下：\n\n一、请贵方就相关进度、交付内容及后续时间安排作出明确说明；\n二、请贵方避免以笼统表述替代具体安排，或以临时变更增加不必要的协调成本；\n三、我方将依据后续实际沟通情况，对相关安排作出相应调整。\n\n本函仅用于表达方式转换，不代表任何正式法律意见。\n\n特此函告。`,
    },
    boundary: {
      title: '关于贵方相关联系边界事项的提示函',
      body: `贵方：\n\n鉴于贵方围绕“${topic}”的相关联系频次、方式或措辞已对我方正常安排造成一定干扰，现就有关事项提示如下：\n\n一、请贵方尊重必要的沟通边界，并选择合理时间及适当方式进行联系；\n二、请贵方停止重复、急迫或缺乏必要性的催促性表达；\n三、如确有事项需沟通，请以清晰、克制、可归档的文字方式一次性说明。\n\n本函仅用于表达方式转换，不代表任何正式法律意见。\n\n特此函告。`,
    },
    clarification: {
      title: '关于贵方相关说明及澄清事项的提示函',
      body: `贵方：\n\n鉴于双方围绕“${topic}”的相关事项存在事实表述不清、原因说明不足或责任边界模糊等情况，已影响我方对事项的合理判断。现就有关事项提示如下：\n\n一、请贵方就相关事实、原因及后续处理方式作出明确说明；\n二、请贵方避免继续使用含混、转移重点或无法核验的表述；\n三、我方期待贵方以克制、完整且负责的方式完成必要澄清。\n\n本函仅用于表达方式转换，不代表任何正式法律意见。\n\n特此函告。`,
    },
    generic: {
      title: '关于贵方相关事项的提示函',
      body: `贵方：\n\n鉴于贵方相关表述或行为已围绕“${topic}”对我方造成一定困扰，现就有关事项提示如下：\n\n一、请贵方正视相关沟通内容，并以克制、明确、可归档的方式作出回应；\n二、请贵方避免继续采取可能扩大误解、增加沟通成本或影响后续安排的处理方式；\n三、我方保留根据实际情况调整后续沟通方式之权利。\n\n本函仅用于表达方式转换，不代表任何正式法律意见。\n\n特此函告。`,
    },
  }

  return {
    id,
    kind,
    ...templates[kind],
  }
}

export function generateLegalFrench(input: string): GeneratedLetter {
  const normalized = input.trim()

  if (containsAny(normalized, keywordGroups.communication)) {
    return buildLetter('communication', normalized)
  }

  if (containsAny(normalized, keywordGroups.delivery)) {
    return buildLetter('delivery', normalized)
  }

  if (containsAny(normalized, keywordGroups.boundary)) {
    return buildLetter('boundary', normalized)
  }

  if (containsAny(normalized, keywordGroups.clarification)) {
    return buildLetter('clarification', normalized)
  }

  return buildLetter('generic', normalized)
}