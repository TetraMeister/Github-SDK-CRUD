# GitHubSDK

A small client / [SDK](https://en.wikipedia.org/wiki/Software_development_kit) that wraps the [GitHub REST API](https://docs.github.com/en/rest) so you don't have to rebuild verbose `fetch()` instructions in every project. Instead of hand-writing headers, auth and pagination each time, you create one instance and call expressive methods on it.

```javascript
const gh = new GitHubSDK('TetraMeister', 'secret-token');
gh.sendInvitation('task-js-testing', 'bogolubow');
```

Built test-first, following the **red–green–refactor** TDD cycle — the tests define what the tool does before the implementation exists.

**Main features**:
- Class-based wrapper over the GitHub REST API with a single shared config
- Authenticated requests via a personal access token (kept out of the repo)
- Automatic pagination that follows the API's `Link` header until there are no pages left
- Graceful handling of empty `204 No Content` responses
- Full Jest test suite covering every public method


&nbsp;

## 💡 Technologies

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Jest](https://img.shields.io/badge/-jest-%23C21325?style=for-the-badge&logo=jest&logoColor=white)
![Webpack](https://img.shields.io/badge/webpack-%238DD6F9.svg?style=for-the-badge&logo=webpack&logoColor=black)
![Babel](https://img.shields.io/badge/Babel-F9DC3E?style=for-the-badge&logo=babel&logoColor=black)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

![Tests](https://img.shields.io/badge/tests-20%20passing-success?style=for-the-badge&logo=jest&logoColor=white)


&nbsp;

## 💿 Installation

The project uses node and npm. Having them installed, type into the terminal:

```
npm i
```

The SDK talks to the **live** GitHub API, so authenticated calls need a [personal access token](https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token). Place it in a `.env` file in the project root (already covered by `.gitignore`):

```
GITHUB_TOKEN=your_token_here
```

Available scripts:

| Command | What it does |
| ------- | ------------ |
| `npm test` | runs the Jest suite in watch mode |
| `npm start` | serves the app with webpack-dev-server |
| `npm run build` | builds the production bundle |


&nbsp;

## 🤔 Solutions provided in the project

- **Auto-pagination via the `Link` header** — when a `perPage` value is passed, `_fetch` keeps requesting the next page until GitHub stops sending a `rel="next"` link, then returns the flattened result. This means callers get the *full* list without worrying about page numbers:

```javascript
async _fetch(path, params, withCode = false, perPage = null) {
  let url = this.url + path

  if (perPage) {
    const result = [];
    url += `?per_page=${perPage}`;

    while (url) {
      const resp = await fetch(url, params);

      if (!resp.ok) {
        throw new Error(`HTTP Error: ${resp.status}`)
      }

      const data = await resp.json();
      result.push(...data)

      const linkHeader = resp.headers.get('Link');
      const match = linkHeader?.match(/(?<=<)([\S]*)(?=>; rel="next")/i);
      url = match ? match[0] : null;
    }

    return result
  }
  // ...single-response branch below
}
```

&nbsp;

- **Graceful `204 No Content` handling** — inviting a user who is already a collaborator returns `204` with an empty body, so calling `.json()` throws. Instead of crashing, the SDK returns the status code and captures the error message as data:

```javascript
if (withCode) {
  const result = {
    code: resp.status
  }

  try {
    result.data = await resp.json()
  } catch (err) {
    result.data = err.message
  }

  return result;
}
```

&nbsp;

- **Reusable request config with `_buildParams`** — every method builds its request through one private helper, so auth, headers and API version live in a single place. Body is only attached when it's actually needed:

```javascript
_buildParams(method, body = null) {
  const params = {
    method: String(method),
    credentials: 'same-origin',
    redirect: 'follow',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${this.secretToken}`,
      'X-GitHub-Api-Version': '2026-03-10'
    }
  }

  if (body) {
    params.body = body;
  }

  return params;
}
```

&nbsp;

- **Unit tests & pass rate (TDD)** — the SDK was written test-first and is fully covered by **20 passing tests** across 6 method suites (`sendInvitation`, `getUser`, `getUsersRepoList`, `getRepo`, `getLanguages`, `getRepoCommits`). Each method is verified on two fronts: its argument guards (throwing on missing params) and its real response against the live API. A typical pair looks like this:

```javascript
describe('.getUser()', () => {
  it('should throw exception if parameter isn\'t set', () => {
    const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
    expect(() => gh.getUser()).toThrow(new Error('Please specify the username to fetch information'));
  });
  it('should return login property same as searched userName', async () => {
    const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
    const data = await gh.getUser('TetraMeister');
    expect(data.login).toBe('TetraMeister');
  });
});
```

&nbsp;

A couple of smaller configuration hurdles worth noting:

| Issue | Solution |
| ----- | -------- |
| Token leaking into the bundle | injected at build time via `dotenv` + webpack's `DefinePlugin` |
| `node-fetch` ESM not transpiled by `babel-jest` | `"transformIgnorePatterns": []` in the `jest` config |
| Token available inside tests | `"setupFiles": ["dotenv/config"]` loads `.env` before each run |


&nbsp;

## 💭 Conclusions for future projects

A few directions I'd take this further:

#### Self-updating portfolio:
The original stretch goal — wire `getUsersRepoList` and `getLanguages` into a page that builds itself from live GitHub data, so a portfolio stays current without manual edits.

#### More operational coverage:
Right now the SDK leans on read methods plus invitations. Extending it toward commit comments, issues and repository activity would turn it into a more complete management tool rather than a focused client.

#### A real interface:
The project ships with an empty `index.html` and an `app.js` entry point — the natural next step is a small UI on top of the SDK so the data it fetches is actually visible, instead of living only in test assertions.


&nbsp;

## 🙋‍♂️ Feel free to contact me
Write sth nice ;) Find me on GitHub — [TetraMeister](https://github.com/TetraMeister).


&nbsp;

## 👏 Special thanks
Thanks to my [Mentor - Mateusz Bogolubow (devmentor.pl)](https://devmentor.pl/) – for providing me with this task and for the code review.
