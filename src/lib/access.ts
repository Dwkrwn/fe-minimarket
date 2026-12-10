import type { AdminWorkspaceMode, SessionUser } from '@/stores/auth'

export function canVisit(
  user: SessionUser,
  path: string,
  name: string,
  editing: boolean,
  requiresSuperAdmin = false,
  workspaceMode: AdminWorkspaceMode | null = null,
): boolean {
  const superAdmin = user.role.system_key === 'SUPER_ADMIN'
  const isAdminOnly = user.role.system_key === 'ADMIN'
  const manager = superAdmin || isAdminOnly
  if (requiresSuperAdmin && !superAdmin) return false
  if (name === 'Dashboard' || name === 'WorkspaceSelect') return true
  if (isAdminOnly && workspaceMode === 'gudang' && path.startsWith('/pos')) return false
  if (isAdminOnly && workspaceMode === 'kasir' && (path.startsWith('/inventory') || path.startsWith('/purchasing'))) return false
  if (['/setup/user_default', '/setup/m_role'].some(base => path === base || path.startsWith(base + '/')) && !manager) return false
  if (superAdmin) return true
  const menu = [...user.menus].sort((a, b) => b.path.length - a.path.length)
    .find(menu => path === menu.path || path.startsWith(menu.path + '/'))
  if (!menu) return false
  const action = /\/form(?:\/|$)/.test(path) ? (editing ? 'is_update' : 'is_create') : 'is_read'
  return !!user.permissions[menu.id]?.is_read && !!user.permissions[menu.id]?.[action]
}
