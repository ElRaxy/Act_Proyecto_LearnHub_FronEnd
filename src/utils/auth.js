export const getRole = () => (localStorage.getItem('profile') || 'GUESS').toUpperCase()

export const getUserId = () => localStorage.getItem('userId') || ''

export const isGuest = role => role === 'GUESS'
export const isAdmin = role => role === 'ADMINISTRADOR'
export const isProfesor = role => role === 'PROFESOR'
export const isAlumno = role => role === 'ALUMNO'
export const isAuthenticatedRole = role =>
  isAdmin(role) || isProfesor(role) || isAlumno(role)

export const canReadCourses = role => isAuthenticatedRole(role) || isGuest(role)
export const canManageCourses = role => isAdmin(role) || isProfesor(role)
export const canDeleteCourses = role => isAdmin(role)

export const canViewUsersList = role => isAuthenticatedRole(role)
export const canDeleteUsers = role => isAdmin(role)
export const canEditUser = role => isAdmin(role) || isProfesor(role)

export const canViewEnrollments = role => isAuthenticatedRole(role)
export const canManageEnrollments = role => isAdmin(role) || isProfesor(role)
export const canDeleteEnrollments = role => isAdmin(role)
