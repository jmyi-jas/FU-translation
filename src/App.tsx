import { useState } from 'react'
import './App.css'
import { GeneratedLetter, generateLegalFrench } from './legalFrench'

const emptyLetter = `情绪函字第 ____ 号

关于相关事项的提示函

贵方：

待提交原始情绪陈述后，本处将对相关措辞进行书面化整理。

特此提示。`

function formatLetter(letter: GeneratedLetter | null) {
  if (!letter) {
    return emptyLetter
  }

  return `${letter.id}

${letter.title}

${letter.body}`
}

function App() {
  const [input, setInput] = useState('')
  const [letter, setLetter] = useState<GeneratedLetter | null>(null)
  const [notice, setNotice] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    const normalized = input.trim()

    if (!normalized) {
      setNotice('请先提交一段需要降温的原话。')
      setLetter(null)
      return
    }

    setIsGenerating(true)
    setNotice('正在对相关措辞进行降温、归纳及书面化处理……')

    window.setTimeout(() => {
      setLetter(generateLegalFrench(normalized))
      setNotice('拟函文本已形成。发送前请确认是否真的有必要。')
      setIsGenerating(false)
    }, 540)
  }

  return (
    <main className="workbench">
      <header className="masthead">
        <div>
          <p className="kicker">legal french stationery</p>
          <h1>法律法语 FU 翻译器</h1>
          <p className="subtitle">
            将不便直接发送的话，转化为看似克制、正式、可归档的书面措辞。
          </p>
        </div>
        <span className="paper-tag">非法律意见，仅供情绪降温</span>
      </header>

      <section className="desk-layout" aria-label="情绪话转拟函告文本">
        <section className="paper draft-paper" aria-labelledby="input-title">
          <span className="tape tape-left" aria-hidden="true" />
          <div className="paper-heading">
            <p className="section-mark">incoming statement</p>
            <h2 id="input-title">原始情绪陈述</h2>
            <p>请提交一段尚未降温的原话。</p>
          </div>
          <label className="sr-only" htmlFor="raw-statement">
            原始情绪陈述
          </label>
          <textarea
            id="raw-statement"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="例如：你能不能别再装没看见了？消息看到了就回一下很难吗？"
            rows={11}
          />
          <p className="notice" aria-live="polite">
            {notice || ' '}
          </p>
        </section>

        <div className="stamp-control">
          <button
            className="seal-button"
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            aria-label="转为拟函告文本"
            title="转为拟函告文本"
          >
            ▣
          </button>
        </div>

        <section className="paper letter-paper" aria-label="拟函告文本输出">
          <span className="tape tape-right" aria-hidden="true" />
          <div className="letter-head">
            <span>拟函告文本</span>
            <span>可归档副本</span>
          </div>
          <pre className={letter ? 'letter-text letter-text-ready' : 'letter-text'}>
            {formatLetter(letter)}
          </pre>
          <div className={letter ? 'red-stamp red-stamp-ready' : 'red-stamp'} aria-hidden="true">
            <span>{letter ? '已拟函' : '待受理'}</span>
          </div>
        </section>
      </section>

      <footer className="disclaimer">
        本工具仅提供表达方式转换，不构成法律意见、律师函或任何形式的正式法律服务。
      </footer>
    </main>
  )
}

export default App
