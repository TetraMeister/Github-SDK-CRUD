export default class GitHubSDK {
  constructor(name, secretToken) {
    this.secretToken = secretToken;
    this.name = name;
    this.url = 'https://api.github.com/'
  };

  sendInvitation(repoName, userName) {
    if (!repoName) {
      throw new Error('Please specify the repository to invite user in')
    };

    if (!userName) {
      throw new Error('Please specify username of the recipient to send an invitation')
    };

    const path = `repos/${this.name}/${repoName}/collaborators/${userName}`;
    const body = JSON.stringify({
      permission: 'pull'
    });

    return this._fetch(path, this._buildParams('PUT', body), true)
  }

  getUser(userName) {
    if (!userName) {
      throw new Error('Please specify the username to fetch information')
    };

    const path = `users/${userName}`;

    return this._fetch(path, this._buildParams('GET'));
  }

  getUsersRepoList(userName) {
    if (!userName) {
      throw new Error('userName parameter is not defined')
    }

    const path = `users/${userName}/repos`;

    return this._fetch(path, this._buildParams('GET'), false, 100);
  }

  getRepo(userName, repoName) {
    if (!userName) {
      throw new Error('Specify author\'s userName to get repository data');
    };

    if (!repoName) {
      throw new Error('Specify the repoName to get repository data');
    };

    return this._fetch(`repos/${userName}/${repoName}`, this._buildParams("GET"))
  }

  getLanguages(userName, repoName) {
    if (!userName) {
      throw new Error('Specify author\'s userName to get repository languages');
    };

    if (!repoName) {
      throw new Error('Specify the repoName to get repository languages');
    };

    return this._fetch(`repos/${userName}/${repoName}/languages`, this._buildParams("GET"))
  }

  getRepoCommits(userName, repoName) {
    if (!userName) {
      throw new Error('Specify author\'s userName to get repository commits');
    };

    if (!repoName) {
      throw new Error('Specify the repoName to get repository commits');
    };

    return this._fetch(`repos/${userName}/${repoName}/commits`, this._buildParams("GET"), false, 100)
  }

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
        // const pagesRemaining = linkHeader && linkHeader.includes('rel="next"');

        // if (pagesRemaining) {
        //   url = linkHeader.match(/(?<=<)([\S]*)(?=>; rel="next")/i)[0]
        // } else {
        //   url = null
        // }

        const match = linkHeader?.match(/(?<=<)([\S]*)(?=>; rel="next")/i);
        url = match ? match[0] : null;
      }

      return result
    }

    const resp = await fetch(url, params);

    if (!resp.ok) {
      throw new Error(`HTTP Error: ${resp.status}`)
    }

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

    return resp.json();
  }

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
}