import { ArrowRight, Github, Heart, Mail, Package } from 'lucide-react'
import { useLanguage } from './i18n'
import { repository } from './community'
import { siteUrl } from './metadata'
import { CopyButton } from './ui'
import { track } from './analytics'

export function Support() {
  const { label, lang } = useLanguage()
  const inquiry = `${repository}/issues/new?title=${encodeURIComponent('[合作咨询] Foomword 教学包或工作坊')}&body=${encodeURIComponent('合作方向：\\n目标人群：\\n预计规模：\\n预算范围：\\n\\n请勿在公开 Issue 中填写密码、个人联系方式或其他隐私信息。')}`
  return <main className="support-page wrap"><section className="support-hero"><Heart size={36} /><h1>{label('support')}</h1><p>{label('supportIntro')}</p></section>
    <div className="support-grid"><article><Package size={27} /><h2>{label('kit')}</h2><p>11 个主题项目，包含课堂步骤、练习任务、验收答案和可复用提示词。教师可先下载公开样章，再决定是否需要定制版本。</p><a className="solid" href="/foomword-teaching-sample.html" download>下载样章 <ArrowRight size={17} /></a></article>
      <article><Github size={27} /><h2>GitHub 合作咨询</h2><p>公开提交教学包、工作坊或内容赞助的需求。我们会在 Issue 中继续沟通，不会在站内收集付款信息。</p><a className="solid" href={inquiry} target="_blank" rel="noopener noreferrer" onClick={() => track('inquiry_click')}>打开咨询草稿 <ArrowRight size={17} /></a></article>
      <article><Mail size={27} /><h2>支持配置</h2><p>暂未启用外部收款。部署时可通过 HTTPS 的环境变量接入下单或赞助链接，未配置时页面不会显示虚假的支付入口。</p><CopyButton text={siteUrl('#support', lang)} link caption={label('copyLink')} /></article></div>
    <p className="support-foot">公开咨询请勿填写密钥、电话号码或其他隐私信息。内容以 CC BY 4.0 发布，代码以 MIT 发布。</p>
  </main>
}
