import FadeIn from "./FadeIn";

const links = [
  { label: "X (Twitter)", url: "https://x.com/" },
  { label: "Instagram", url: "https://www.instagram.com/" },
  { label: "GitHub", url: "https://github.com/come7kamuna" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-3xl mx-auto text-center">
      <FadeIn>
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="text-gray-500 mb-12">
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
              className="px-6 py-3 border border-gray-200 rounded-full text-sm text-gray-700 hover:border-black hover:text-black transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}