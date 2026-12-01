import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-3xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-bold mb-12 text-center">About</h2>
      </FadeIn>

      <div className="flex flex-col gap-6 text-gray-600 leading-relaxed">
        <FadeIn delay={0.1}>
          <p>
            Ruby / Rails・PHP / Laravel をメインにWebエンジニアとして働いています。
            最近はUI/UXデザインにこだわることが楽しくなってきて、
            デザインから実装まで一貫して携わる仕事がしたいと思っています。
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p>
            仕事以外では、育児日記イラストをSNSに投稿したり、
            LINEスタンプやテキスタイルデザインを作ったり。
            コードを書くのも、絵を描くのも、根っこにあるのは
            「自分の手で何かを生み出したい」という気持ちです。
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p>料理も好きで、レシピを見ずに作るのが好きです。</p>
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="mt-12 flex flex-wrap gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Location</span>
            <span className="text-sm font-medium">Japan</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Role</span>
            <span className="text-sm font-medium">Web Engineer & Designer</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Interests</span>
            <span className="text-sm font-medium">UI/UX・Illustration・Textile</span>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}