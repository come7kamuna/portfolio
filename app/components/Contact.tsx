import FadeIn from "./FadeIn";

const links = [
  { label: "X (Twitter)", url: "https://x.com/" },
  { label: "Instagram", url: "https://www.instagram.com/" },
  { label: "GitHub", url: "https://github.com/come7kamuna" },
];

export default function Contact() {
  return (
    <section id="contact" className="overflow-hidden">

      {/* 山エリア（背景透明→グラデーションが見える） */}
      <div className="relative pt-[38%]">
        <img
          src="/image/mt-back.svg"
          alt=""
          className="absolute bottom-0 left-0 w-full z-0"
        />
        <img
          src="/image/mt-front.svg"
          alt=""
          className="absolute bottom-0 left-0 w-full z-10"
        />
      </div>

      {/* 緑エリア（コンテンツ） */}
      <div
        className="px-6 pt-0 pb-50 text-center"
        style={{ backgroundColor: "#388e3c" }}
      >
        <div className="relative max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-6 text-white">Contact</h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mb-12 text-white/80">
              お仕事のご依頼・ご相談はお気軽にどうぞ。
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex justify-center gap-6 flex-wrap">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-white rounded-full text-sm text-white hover:bg-white hover:text-green-800 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

    </section>
  );
}