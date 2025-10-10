import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('es', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

export function getCompilerUrl(language: string): string {
  const compilers: Record<string, string> = {
    html: 'https://www.programiz.com/html/online-compiler/',
    css: 'https://www.programiz.com/css/online-compiler/',
    javascript: 'https://www.programiz.com/javascript/online-compiler/',
    python: 'https://www.programiz.com/python-programming/online-compiler/',
    react: 'https://www.programiz.com/javascript/online-compiler/',
    'react-native': 'https://www.programiz.com/javascript/online-compiler/',
  }

  return compilers[language] || compilers.javascript
}

export function getAlternativeCompilers(language: string): { name: string; url: string }[] {
  if (language === 'react') {
    return [
      { name: 'StackBlitz', url: 'https://stackblitz.com/edit/react' },
      { name: 'CodeSandbox', url: 'https://codesandbox.io/s/react-new' },
    ]
  }

  if (language === 'react-native') {
    return [
      { name: 'Expo Snack', url: 'https://snack.expo.dev' },
      { name: 'StackBlitz', url: 'https://stackblitz.com/edit/react-native-web' },
    ]
  }

  return []
}

