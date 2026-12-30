const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const casebookHtml = fs.readFileSync(path.join(root, 'casebook.html'), 'utf8');
const launchesHtml = fs.readFileSync(path.join(root, 'launches.html'), 'utf8');
const howIWorkHtml = fs.readFileSync(path.join(root, 'how-i-work.html'), 'utf8');
const aboutHtml = fs.readFileSync(path.join(root, 'about.html'), 'utf8');

function loadScript(fetchImpl) {
  const elements = { '#repoList': { innerHTML: '' }, '#repoStatus': {}, '#copyright': {} };
  const window = {
    location: { hostname: '127.0.0.1' },
    matchMedia: () => ({ matches: true }),
  };
  const context = vm.createContext({
    document: {
      querySelector: (selector) => elements[selector] || null,
      querySelectorAll: () => [],
    },
    window,
    fetch: fetchImpl || (async () => { throw new Error('Offline'); }),
    console: { info() {} },
  });
  vm.runInContext(source, context);
  const api = vm.runInContext('({ getDisplayRepos, renderRepos, loadRepos, fallbackRepos })', context);
  return { ...api, elements, window };
}

const names = (repos) => Array.from(repos, (repo) => repo.name);

test('the homepage explicitly includes LLM applications, Agent and multimodal work', () => {
  assert.match(html, /<title>[^<]*大模型应用[^<]*Agent[^<]*多模态/);
  assert.match(html, /AI 产品经理/);
  assert.match(html, /Agent、RAG 与多模态/);
});

test('the AIRI feature lives on the homepage and casebook holds the four featured case studies', () => {
  assert.match(html, /id="airi"/);
  assert.match(html, /assets\/hero-airi-character-original\.png/);
  assert.match(html, /href="casebook\.html">进入精选案例/);
  const featured = casebookHtml.slice(casebookHtml.indexOf('id="featured"'), casebookHtml.indexOf('</main>'));
  const titles = Array.from(featured.matchAll(/<h3>(.*?)<\/h3>/g), (match) => match[1].replace(/<[^>]+>/g, ''));
  assert.deepEqual(titles, ['这件针织衫能标「纯棉」吗？', 'SeaMe AI 电商工具平台', '职航 CareerPilot', 'AIRI Memory Agent']);
  const eg = featured.match(/<article id="egagent-case".*?<\/article>/s)[0];
  for (const url of ['demo/egagent/', 'projects/egagent/', 'cases/egagent.html']) {
    assert.ok(eg.includes(`href="${url}"`));
  }
  for (const filename of ['egagent', 'ecommerce-ai-tools', 'careerpilot', 'airi-memory']) {
    const location = `cases/${filename}.html`;
    assert.ok(featured.includes(`href="${location}"`));
    const localCase = fs.readFileSync(path.join(root, location), 'utf8');
    assert.ok(localCase.includes('href="../casebook.html"') || localCase.includes('href="../launches.html"'));
  }
  const publicSiteLink = 'href="https://www.seame.com.cn/"';
  const seaMe = fs.readFileSync(path.join(root, 'cases/ecommerce-ai-tools.html'), 'utf8');
  assert.ok(featured.includes(publicSiteLink));
  assert.ok(seaMe.includes(publicSiteLink));
});

test('the version page links the current homepage and a fixed archive commit', () => {
  assert.match(html + aboutHtml, /href="history\/">版本历史/);
  const historyPath = path.join(root, 'history');
  const history = fs.readFileSync(path.join(historyPath, 'index.html'), 'utf8');
  assert.match(history, /AI 产品经理作品集（当前版本）/);
  assert.match(history, /href="\.\.\/index\.html">打开当前首页/);
  assert.match(history, /米白紫色版（固定存档）/);
  assert.match(history, /href="cream-purple\/">打开米白紫色版/);
  assert.match(history, /github\.com\/Iroha-P\/Iroha-P\.github\.io\/tree\/5460a50b876b43fad25f5c81663b7f1f7adb086e/);
  assert.ok(history.includes('href="gemini/"'));
  assert.ok(history.includes('href="../experience/"'));
  assert.equal((history.match(/<article>/g) || []).length, 4);
  assert.equal(fs.readdirSync(historyPath, { withFileTypes: true }).some(entry => entry.isDirectory()), false);
});

test('All 9 projects are ranked by importance without removing any existing project', () => {
  const additionalProjects = launchesHtml.slice(launchesHtml.indexOf('id="work"'));
  const titles = Array.from(additionalProjects.matchAll(/<h3>(.*?)<\/h3>/g), (match) => match[1]);
  assert.deepEqual(titles.slice(0, 9), [
    'EGAgent 跨境商品审核与商家运营',
    'SeaMe AI 电商工具平台', 'GradLoop', '职航 CareerPilot', 'AIRI Memory Agent',
    'MultiModal-QC', 'MiniBox', 'Code Island', 'Image2 Local Studio',
  ]);
  assert.match(launchesHtml + howIWorkHtml, /89\.02% Acc/);
  assert.match(howIWorkHtml, /测试集 n=173：Accuracy 89\.02%、F1 0\.893、ROUGE-L 0\.249/);
  assert.match(launchesHtml, /GPT-SoVITS/);
  assert.match(aboutHtml, /LoRA\/QLoRA/);
});

test('GradLoop distinguishes the public synthetic demo from the local model lab', () => {
  assert.match(launchesHtml, /公开演示[^<]*合成语料/);
  assert.match(howIWorkHtml, /10\/10/);
  assert.match(howIWorkHtml, /固定 5 例评测未获提升，保留 Base/);
  assert.match(howIWorkHtml, /https:\/\/github\.com\/Iroha-P\/gradloop-ragsdk-omni-training/);
});

test('case numbers and next links follow the directory and all local images exist', () => {
  const numbers = Array.from(launchesHtml.matchAll(/class="case-number [^"]+">(\d+)/g), (match) => match[1]);
  assert.deepEqual(numbers, ['01', '02', '03', '04', '05', '06', '07', '08', '09']);
  const files = [...launchesHtml.matchAll(/class="few-row-arrow" href="cases\/([^"]+)"/g)].map(m => m[1]);
  assert.equal(files.length, 9);
  files.forEach((file, i) => {
    const page = fs.readFileSync(path.join(root, 'cases', file), 'utf8');
    assert.ok(page.includes(`CASE ${numbers[i]} ·`), file);
    assert.ok(page.includes(`class="next-launch-title" href="${files[(i+1)%files.length]}"`), file);
  });
  for (const pageText of [html, casebookHtml, launchesHtml, howIWorkHtml, aboutHtml]) {
    for (const [, filename] of pageText.matchAll(/<img[^>]+src="(assets\/[^\"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(root, filename)), `Missing image: ${filename}`);
    }
  }
});

test('offline project index starts with both GradLoop repositories and retains multimodal projects', () => {
  const { fallbackRepos } = loadScript();
  assert.deepEqual(names(fallbackRepos).slice(0, 2), ['gradloop-ragsdk-omni', 'gradloop-ragsdk-omni-training']);
  assert.ok(names(fallbackRepos).includes('MultiModal-QC'));
  assert.ok(names(fallbackRepos).includes('MiniBox'));
  assert.ok(!names(fallbackRepos).includes('cc-switch'));
});

test('a successful GitHub snapshot never reintroduces missing, private or archived featured repositories', () => {
  const { getDisplayRepos } = loadScript();
  assert.deepEqual(names(getDisplayRepos([
    { name: 'MultiModal-QC', private: true },
    { name: 'airi-gemma', archived: true },
    { name: 'Iroha-P.github.io' },
    { name: 'actual-public-project', private: false, archived: false },
  ])), ['actual-public-project']);
  assert.deepEqual(names(getDisplayRepos([])), []);
});

test('featured public projects lead, then all other public repositories sort by recency', () => {
  const { getDisplayRepos } = loadScript();
  const repos = [
    { name: 'older', pushed_at: '2026-01-01T00:00:00Z' },
    { name: 'MultiModal-QC' },
    { name: 'recent', pushed_at: '2026-10-01T00:00:00Z' },
    { name: 'gradloop-ragsdk-omni' },
    { name: 'bad-date', pushed_at: 'invalid' },
  ];
  assert.deepEqual(names(getDisplayRepos(repos)), [
    'gradloop-ragsdk-omni', 'MultiModal-QC', 'recent', 'older', 'bad-date',
  ]);
});

test('Fork repositories are labeled instead of presented as original projects', () => {
  const { renderRepos, elements } = loadScript();
  renderRepos([{ name: 'upstream-tool', fork: true, language: 'TypeScript' }]);
  assert.match(elements['#repoList'].innerHTML, /Fork · 上游项目/);
});

test('repository text is escaped and links stay on the owner GitHub namespace', () => {
  const { renderRepos, elements } = loadScript();
  renderRepos([{ name: 'test-project', description: '<img onerror="alert(1)">', html_url: 'javascript:alert(1)' }]);
  const markup = elements['#repoList'].innerHTML;
  assert.match(markup, /&lt;img onerror=&quot;alert\(1\)&quot;&gt;/);
  assert.match(markup, /href="https:\/\/github\.com\/Iroha-P\/test-project"/);
  assert.doesNotMatch(markup, /javascript:/);
});

test('malformed records do not create fake repository links or break a valid snapshot', () => {
  const { getDisplayRepos } = loadScript();
  assert.deepEqual(names(getDisplayRepos([null, {}, { name: '../unsafe' }, { name: 'valid.repo-1' }])), ['valid.repo-1']);
});

test('local preview uses the dated offline index without requesting the API', async () => {
  let calls = 0;
  const { loadRepos, elements } = loadScript(async () => { calls++; });
  await loadRepos();
  assert.equal(calls, 0);
  assert.match(elements['#repoStatus'].textContent, /2026-10-09/);
  assert.match(elements['#repoList'].innerHTML, /gradloop-ragsdk-omni/);
});

test('live sync renders exactly the current public snapshot', async () => {
  const { loadRepos, elements, window } = loadScript(async () => ({ ok: true, json: async () => [{ name: 'only-public' }] }));
  window.location.hostname = 'iroha-p.github.io';
  await loadRepos();
  assert.match(elements['#repoList'].innerHTML, /only-public/);
  assert.doesNotMatch(elements['#repoList'].innerHTML, /gradloop-ragsdk-omni/);
  assert.match(elements['#repoStatus'].textContent, /已从 GitHub 同步/);
});

test('API failure keeps the working offline index and explains its freshness', async () => {
  const { loadRepos, elements, window } = loadScript(async () => ({ ok: false, status: 403 }));
  window.location.hostname = 'iroha-p.github.io';
  await loadRepos();
  assert.match(elements['#repoList'].innerHTML, /MultiModal-QC/);
  assert.match(elements['#repoStatus'].textContent, /内置索引/);
});

test('a malformed API payload falls back instead of silently erasing the index', async () => {
  const { loadRepos, elements, window } = loadScript(async () => ({ ok: true, json: async () => ({ message: 'error' }) }));
  window.location.hostname = 'iroha-p.github.io';
  await loadRepos();
  assert.match(elements['#repoList'].innerHTML, /MultiModal-QC/);
  assert.match(elements['#repoStatus'].textContent, /内置索引/);
});

test('both entry points share nine unique projects with playable media paths and one distinct internship exhibit', () => {
  const gallery = path.join(root, 'experience');
  const source = fs.readFileSync(path.join(gallery, 'content.js'), 'utf8');
  const cards = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}')+1)).cards;
  assert.equal(cards.length, 10);
  assert.equal(new Set(cards.map(c=>c.id)).size, 10);
  const roles = cards.filter(card => card.kind === 'experience');
  assert.equal(roles.length, 1);
  const dewu = roles[0];
  assert.equal(dewu.id, 'dewu');
  assert.equal(dewu.link, '../about.html#dewu-experience');
  assert.ok(fs.existsSync(path.join(gallery, dewu.image)));
  assert.ok(aboutHtml.includes('id="dewu-experience"'));
  assert.ok(aboutHtml.includes('href="experience/#dewu"'));
  assert.ok(dewu.legend.includes('非业务截图'));
  assert.ok(!dewu.film);
  const projects = cards.filter(card => card.kind !== 'experience');
  assert.equal(projects.length, 9);
  for (const card of projects) {
    assert.ok(launchesHtml.includes('href="experience/#'+card.id+'"'));
    assert.ok(fs.existsSync(path.join(root,card.casePath)));
    const film = card.id === 'egagent' ? '../assets/egagent.mp4' : card.film;
    assert.ok(fs.statSync(path.join(gallery,film)).size > 1024);
  }
});


test('Dewu appears as an ongoing role, while both main marquee tracks repeat the same sequence', () => {
  assert.match(html, /当前实习 · 得物/);
  assert.match(aboutHtml, /得物 · AI 产品运营实习生/);
  assert.match(aboutHtml, /2026\.12 – 至今/);
  for (const name of ['endorse-track', 'few-marquee-track']) {
    const start=html.indexOf('class="'+name+'"');
    const segment=html.slice(start, html.indexOf('</div>',start));
    const items=Array.from(segment.matchAll(/<span class="endorse-item">.*?<\/span>|<span>.*?<\/span>/g), m=>m[0]);
    assert.ok(items.length > 0 && items.length%2===0);
    assert.deepEqual(items.slice(0, items.length/2), items.slice(items.length/2));
    assert.ok(items.some(item=>/得物|DEWU/.test(item)));
  }
});
