export default class GitHubSDK {
  constructor(name, secretToken) {
    this.secretToken = secretToken;
    this.name = name;
  };

  sendInvitation(repoName, userName) {

    if (!repoName) {
      throw new Error('Please specify the repository to invite user in')
    }

    if (!userName) {
      throw new Error('Please specify username of the recipient to send an invitation')
    }

    const url = `https://api.github.com/repos/${this.name}/${repoName}/collaborators/${userName}`;
    const promise = fetch(url, {
      method: 'PUT',
      credentials: 'same-origin',
      redirect: 'follow',
      headers: {
        Accept: 'application/vnd.github.v3+json',
        Authorization: `token ${this.secretToken}`,
      },
      body: JSON.stringify({
        permission: 'pull'
      }),
    });

    return promise
  }
}