export type ProjectsListViewState = "loading" | "error" | "empty" | "ready";

export function resolveProjectsListState<T>(params: {
  projects: readonly T[] | undefined | null;
  hasError?: boolean;
  selectedProjectId?: string | null;
  selectedProject?: T | undefined | null;
}): ProjectsListViewState {
  if (params.hasError) {
    return "error";
  }

  if (
    params.projects === undefined ||
    params.projects === null ||
    (params.selectedProjectId && params.selectedProject === undefined)
  ) {
    return "loading";
  }

  if (params.projects.length === 0) {
    return "empty";
  }

  return "ready";
}
