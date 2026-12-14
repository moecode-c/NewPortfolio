import { profile } from '../data/profile'
import { solutionCount } from './rating'

// Every job is a contest problem. Role, dates and results come from profile.js (matched by company);
// the story and the code live here. A job added to profile.js still shows up without an entry here.
const stories = {
  Datshy: {
    file: 'datshy', title: 'Datshy', type: 'Datshy', tests: 12,
    story: 'Teachers juggle a quiz app, a spreadsheet and a group chat to run one class. Build one place for live quizzes, assignments and evaluations, in Arabic and English.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Socket.io'],
    numbers: { playersAtOnce: 500 },
    solve: ['lead(engineering);', 'build(liveQuizEngine);', 'ship("datshy.com");'],
  },
  'El Zatuna': {
    file: 'el_zatuna', title: 'El Zatuna', type: 'ElZatuna', tests: 9,
    story: 'University students need their courses in one place. Build and maintain the platform end to end, and plan the work of the 2026 interns.',
    stack: ['Laravel', 'PHP', 'SQL', 'Blade'],
    numbers: { students: 800 },
    solve: ['build(coursesPlatform);', 'plan(internTasks);'],
  },
  'Misr International University': {
    file: 'miu_labs', title: 'MIU labs', type: 'MiuLabs', tests: 10,
    story: 'Given a room full of first compile errors, help every student understand why the code breaks and how to fix it.',
    stack: ['C++', 'Java', 'Data structures'],
    numbers: { students: 500 },
    solve: ['for (auto& s : lab) debugWith(s);'],
  },
  'Digital Twin': {
    file: 'digital_twin', title: 'Digital Twin', type: 'DigitalTwin', tests: 14,
    story: 'Lead development on several products at the same time, including InWay, a ride-hailing platform with rider and captain apps.',
    stack: ['React Native', 'Flutter', 'NestJS', 'MongoDB'],
    numbers: { productsReleased: 6 },
    solve: ['lead("InWay");', 'migrate("PostgreSQL", "MongoDB");', 'release(appStores);'],
  },
  Mezatech: {
    file: 'mezatech', title: 'Mezatech', type: 'Mezatech', tests: 8,
    story: 'Join a working team and ship features on FixTech Egypt, a repair services platform.',
    stack: ['Laravel', 'PHP', 'Next.js', 'TypeScript'],
    numbers: { tasksDone: 40 },
    solve: ['while (backlog.size()) ship(backlog.next());'],
  },
  'CTC MENA': {
    file: 'ctc_mena', title: 'CTC MENA', type: 'CtcMena', tests: 7,
    story: 'Turn designs into fast, responsive interfaces that work in every browser.',
    stack: ['React', 'Three.js', 'Tailwind CSS'],
    numbers: { certifications: 15 },
    solve: ['build(interfaces);', 'learn(everything);'],
  },
  IBM: {
    file: 'ibm', title: 'IBM SkillsBuild', type: 'Ibm', tests: 5,
    story: 'Bring IBM SkillsBuild to students who have not heard of it yet, one event at a time.',
    stack: ['Events', 'Community', 'IBM SkillsBuild'],
    numbers: { events: 5 },
    solve: ['for (auto& e : events) invite(students, e);'],
  },
  Freelance: {
    file: 'tutoring', title: 'Tutoring', type: 'Tutoring', tests: 11,
    story: 'Every student gets stuck on a different line. Find it, explain it, and repeat until they no longer need you.',
    stack: ['C++', 'Java', 'Web development', 'Mathematics'],
    numbers: { students: 350, hours: 1750 },
    solve: ['while (!understood(topic)) explain(topic);'],
  },
}

const write = (job, when) => `#include <bits/stdc++.h>
using namespace std;

// ${when.replace('–', '-')}
struct ${job.type} {
    string role = "${job.role}";
    vector<string> stack = {${job.stack.map((s) => `"${s}"`).join(`,\n${' '.repeat(28)}`)}};
${Object.entries(job.numbers).map(([k, v]) => `    int ${k} = ${v};\n`).join('')}
    void solve() {
${job.solve.map((line) => `        ${line}\n`).join('')}    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    ${job.type} job;
    job.solve();
    return 0;
}`

const fallback = (job) => {
  const words = job.company.split(/[^A-Za-z0-9]+/).filter(Boolean)
  return {
    file: words.join('_').toLowerCase(), title: job.company, type: `Job${words.join('')}`, tests: 8,
    story: job.role, stack: ['C++'], numbers: {}, solve: ['work();'],
  }
}

const order = Object.keys(stories)
const rank = (job) => (order.includes(job.company) ? order.indexOf(job.company) : order.length)

const jobs = [...profile.experience]
  .sort((a, b) => rank(a) - rank(b))
  .map((job, i) => {
    const s = { ...(stories[job.company] ?? fallback(job)), role: job.role }
    const letter = String.fromCharCode(65 + i)
    return {
      id: s.file,
      file: `${letter}_${s.file}.cpp`,
      title: `${letter}. ${s.title}`,
      sub: job.role,
      when: job.timeline,
      story: s.story,
      output: job.bullets,
      stack: s.stack.join(', '),
      verdict: 'Accepted',
      tests: s.tests,
      code: write(s, job.timeline),
    }
  })

const extras = [
  {
    id: 'template', file: 'template.cpp', title: 'My contest template', sub: 'Opened before every round', when: 'time limit: 2 hours',
    story: 'The file that starts every contest. Read carefully, solve it, submit.',
    output: [`${solutionCount} C++ solutions, all on GitHub.`], stack: 'C++', verdict: 'Accepted', tests: 3,
    code: `#include <bits/stdc++.h>
using namespace std;

using ll = long long;
#define all(x) (x).begin(), (x).end()

void solve() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    sort(all(a));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;
    while (t--) solve();
    return 0;
}`,
  },
  {
    id: 'wa', file: 'WA_on_test_2.cpp', title: 'It worked on my machine', sub: 'Deleted at 3 am', when: 'time limit: patience',
    story: 'The samples passed. The samples always pass.',
    output: ['Try to submit it and see.'], stack: 'C++, hope', verdict: 'Wrong answer on test 2', tests: 2,
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // surely n is never 0
    cout << 100 / n << endl;
    return 0;
}`,
  },
  {
    id: 'tle', file: 'brute_force_final_v7.cpp', title: 'One more nested loop', sub: 'Deleted during a contest', when: 'time limit: exceeded',
    story: 'Versions 1 to 6 were also final.',
    output: ['The answer, eventually.'], stack: 'C++, four nested loops', verdict: 'Time limit exceeded on test 5', tests: 5,
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, ans = 0;
    cin >> n;
    for (int a = 0; a < n; a++)
        for (int b = 0; b < n; b++)
            for (int c = 0; c < n; c++)
                for (int d = 0; d < n; d++)
                    ans++;  // O(n^4), n = 100000
    cout << ans << endl;
    return 0;
}`,
  },
]

export const jobIds = jobs.map((j) => j.id)
export const solutions = Object.fromEntries([...jobs, ...extras].map((s) => [s.id, s]))

const keywords = new Set('struct int return string vector using namespace const void auto for while if bool long true false nullptr'.split(' '))
const token = /(\/\/.*$)|(#\w+)|("[^"]*"|<[\w/.+]+>)|(\b\d+\b)|(\w+)|(\s+)|([^\w\s])/g

// Splits one line of C++ into [text, kind] pairs for colouring.
export const highlight = (line) =>
  [...line.matchAll(token)].map((m) => [
    m[0],
    m[1] ? 'comment' : m[2] ? 'macro' : m[3] ? 'text' : m[4] ? 'number' : keywords.has(m[0]) ? 'keyword' : 'plain',
  ])
