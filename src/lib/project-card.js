/**
 * Only the fields a project card (and the archive filters) use. Lists of projects are sent to the
 * browser inside the page, so dropping case-study text, metrics etc. keeps the HTML small and fast.
 */
export function toCardProject(project) {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    client: project.client || '',
    category: project.category || '',
    description: project.description || '',
    technologies: project.technologies || [],
    siteUrl: project.siteUrl || '',
    demoDomain: project.demoDomain || '',
    image: project.image || '',
    imageAlt: project.imageAlt || '',
  };
}
