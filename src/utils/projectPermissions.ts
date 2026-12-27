import { Project, User } from '../types';

export function isProjectLeader(
  user: User | null | undefined,
  project: Project | null | undefined
): boolean {
  if (!user || !project) return false;
  const uid = String(user.id);
  if (project.ownerId !== undefined && project.ownerId !== null && String(project.ownerId) === uid) {
    return true;
  }
  return (
    Array.isArray(project.members) &&
    project.members.some(
      m => String(m.userId) === uid && String(m.projectRole || '').toUpperCase() === 'PROJECT_OWNER'
    )
  );
}

export function canManageProject(
  user: User | null | undefined,
  project: Project | null | undefined
): boolean {
  if (!user || !project) return false;
  if (String(user.role || '').toUpperCase() === 'ADMIN') {
    return true;
  }
  return isProjectLeader(user, project);
}
