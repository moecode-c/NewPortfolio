import { profile } from '../data/profile'
import { folders } from './files'
import { solutions } from './solutions'

const places = {
  about: 'win:about', experience: 'dir:exp', projects: 'dir:projects', skills: 'win:skills', contests: 'win:rating', rating: 'win:rating',
  lectures: 'win:lectures', mail: 'win:mail', contact: 'win:mail', education: 'doc:education', cv: `url:${profile.resumePath}`,
}
const themes = { day: 'day', sunset: 'sun', night: 'night' }

const findSolution = (word = '') =>
  Object.values(solutions).find((s) => s.file.toLowerCase() === word || s.id === word.replace(/^[a-z]_|\.cpp$/g, ''))

// Returns what to print, and optionally what to open, submit, change or clear.
export const runCommand = (input) => {
  const [cmd, arg = ''] = input.trim().toLowerCase().split(/\s+/)
  const found = findSolution(arg)
  switch (cmd) {
    case 'help':
      return {
        print: [
          'ls                list my solutions',
          'open <name>       about, experience, projects, skills, contests, lectures, education, mail, cv',
          'g++ <file.cpp>    submit a file, try g++ datshy.cpp',
          'theme <name>      day, sunset, night',
          'whoami, clear',
        ],
      }
    case 'whoami':
      return { print: [profile.shortName, profile.title] }
    case 'ls':
      return { print: [...folders.exp.items.map((f) => f.name), 'template.cpp'] }
    case 'clear':
      return { clear: true }
    case 'g++':
      return found
        ? { print: [`Compiling ${found.file} ...`, 'Submitted. Opening MoeCode.'], go: `code:${found.id}`, submit: found.id }
        : { print: ['g++: fatal error: no input files. Try ls.'] }
    case 'open':
      if (found) return { print: [`Opening ${found.file}`], go: `code:${found.id}` }
      return Object.hasOwn(places, arg) ? { print: [`Opening ${arg}`], go: places[arg] } : { print: ['open: no such file. Try help.'] }
    case 'theme':
      return Object.hasOwn(themes, arg) ? { print: [`Wallpaper set to ${arg}`], theme: themes[arg] } : { print: ['theme: choose day, sunset or night.'] }
    default:
      return { print: [`${cmd}: command not found. Did you mean help?`] }
  }
}
