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

    return this._fetch(path, this._buildParams('PUT', body))
  }

  getUser(userName) {
    if (!userName) {
      throw new Error('Please specify the username to fetch information')
    };

    const path = `users/${userName}`;

    return this._fetch(path, this._buildParams('GET'));
  }

  getPublicReposList(userName) {
    if (!userName) {
      throw new Error('userName parameter is not defined')
    }

    const path = `users/${userName}/repos`;

    return this._fetch(path, this._buildParams('GET'));
  }

  async _fetch(path, params) {
    const resp = await fetch(this.url + path, params);

    if (!resp.ok) {
      throw new Error(`HTTP Error: ${resp.status}`)
    }

    if (resp.status === 204) {
      return null;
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