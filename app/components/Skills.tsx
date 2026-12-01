import FadeIn from "./FadeIn";

const skills = {
  "Backend": ["Ruby / Rails", "PHP / Laravel", "MySQL"],
  "Frontend": ["HTML / CSS", "JavaScript", "TypeScript", "Vue.js", "Next.js"],
  "Design": ["Illustrator", "Photoshop"],
  "Creative": ["イラスト", "LINEスタンプ制作"],
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-3xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>
      </FadeIn>

      <div className="flex flex-col gap-10">
        {Object.entries(skills).map(([category, items], index) => (
          <FadeIn key={category} delay={index * 0.1}>
            <div key={category}>
              <h3 className="text-sm text-gray-400 uppercase tracking-wide mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 border border-gray-200 rounded-full text-sm text-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}