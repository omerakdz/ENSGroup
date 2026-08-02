/**
 * Determines whether a nav link should be treated as active for the
 * current pathname. The homepage only matches exactly; other routes
 * match on their path prefix so nested pages stay highlighted.
 */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
