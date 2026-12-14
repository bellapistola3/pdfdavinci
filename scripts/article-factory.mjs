export function fromParas(id, spec) {
  const build = (paras, steps, faq, heads) => ({
    intro: paras.slice(0, 2),
    steps,
    sections: heads.map((heading, index) => ({
      heading,
      paragraphs: paras.slice(2 + index * 2, 4 + index * 2),
    })).filter((section) => section.paragraphs.length > 0),
    faq,
  });
  const en = build(spec.enParas, spec.enSteps, spec.enFaq, spec.enHeads);
  const bg = build(spec.bgParas, spec.bgSteps, spec.bgFaq, spec.bgHeads);
  if (spec.enMore) en.sections.push({ heading: spec.enMoreHead || 'Before you send the file', paragraphs: [spec.enMore] });
  if (spec.bgMore) bg.sections.push({ heading: spec.bgMoreHead || 'Преди да пратиш файла', paragraphs: [spec.bgMore] });
  if (spec.enExtra) en.sections.push({ heading: 'On a phone', paragraphs: [spec.enExtra] });
  if (spec.bgExtra) bg.sections.push({ heading: 'На практика', paragraphs: [spec.bgExtra] });
  return { id, en, bg };
}

export function wc(article) {
  const bits = [
    ...article.intro,
    ...article.steps.flatMap((step) => [step.name, step.text]),
    ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...article.faq.flatMap((item) => [item.q, item.a]),
  ];
  return bits.join(' ').split(/\s+/).filter(Boolean).length;
}
