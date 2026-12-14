// La clave y el atributo también se leen en el script inline de index.html,
// que aplica el tema antes del primer pintado. Si cambian acá, cambiarlos allá.
const STORAGE_KEY = 'darkMode'

export const toggleDarkMode = (isDark: boolean): void => {
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
  localStorage.setItem(STORAGE_KEY, isDark.toString())
}

export const isDarkModeEnabled = (): boolean => {
  return localStorage.getItem(STORAGE_KEY) === 'true'
}
