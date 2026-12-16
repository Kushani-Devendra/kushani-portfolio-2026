import { CaseSection, Project } from "./data";

// Projects without a written case study fall back to their short text fields.
export function getSections(project: Project): CaseSection[] {
  if (project.sections?.length) return project.sections;
  return [
    { id: "overview", title: "Overview", text: project.overview },
    { id: "problem", title: "The problem", text: project.challenge },
    { id: "approach", title: "What I did", text: project.solution },
    { id: "result", title: "Where it landed", text: project.outcome },
  ].flatMap(({ id, title, text }) => (text ? [{ id, title, body: [text] }] : []));
}

// 200 words a minute, counting everything written in the case study.
export function readingMinutes(project: Project) {
  const text = [
    project.brief,
    project.summary,
    ...getSections(project).flatMap(({ title, body, points, features, figures }) => [
      title,
      ...body,
      ...(points ?? []).flat(),
      ...(features ?? []).flatMap((feature) => [feature.title, feature.text]),
      ...(figures ?? []).map(({ about }) => about),
    ]),
    ...(project.takeaways ?? []).flatMap(({ title, body }) => [title, body]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
