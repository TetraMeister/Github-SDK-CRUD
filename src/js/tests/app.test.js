import GitHubSDK from "../GitHubSDK";

describe('GitHubSDK', () => {
  describe('.sendInvitation()', () => {
    it('should throw exception if repoName parameter is unset', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.sendInvitation("", "TetraMeister")).toThrow(new Error('Please specify the repository to invite user in'))
    });
    it('should throw exception if userName parameter is unset', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.sendInvitation("repoName", "")).toThrow(new Error('Please specify username of the recipient to send an invitation'))
    });
    it('should return an object with status 204 and data property with error msg "Unexpected end of JSON input"', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const data = await gh.sendInvitation('task-js-testing', 'bogolubow');
      expect(data.code).toBe(204)
      expect(data.data).toBe('Unexpected end of JSON input')
    });
  });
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
  describe('.getUsersRepoList()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.getUsersRepoList()).toThrow(new Error('userName parameter is not defined'));
    });
    it('should return an array as a response', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getUsersRepoList('TetraMeister');
      expect(Array.isArray(data)).toBe(true)
    });
    it('should return list of repos owned by TetraMeister', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getUsersRepoList('TetraMeister');
      expect(data.length).toBeGreaterThan(0);
      data.forEach((repo) => expect(repo.owner.login).toBe('TetraMeister'))
    })
  });
  describe('.getRepo()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getRepo(null, "task-js-testing")).toThrow(new Error('Specify author\'s userName to get repository data'))
    });
    it('should throw exception when repoName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getRepo("TetraMeister", null)).toThrow(new Error('Specify the repoName to get repository data'))
    });
    it('should return owner\'s login when fulfilled', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const data = await gh.getRepo('TetraMeister', 'task-js-testing');
      expect(data.owner.login).toBe('TetraMeister');
    });
    it('should return name of repo when fulfilled', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const data = await gh.getRepo('TetraMeister', 'task-js-testing');
      expect(data.name).toBe('task-js-testing');
    });
  });
  describe('.getLanguages()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getLanguages(null, "task-js-testing")).toThrow(new Error('Specify author\'s userName to get repository languages'))
    });
    it('should throw exception when repoName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getLanguages("TetraMeister", null)).toThrow(new Error('Specify the repoName to get repository languages'))
    });
    it('should find js language in response when fulfilled', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const data = await gh.getLanguages('TetraMeister', 'task-js-testing');
      expect(data).toHaveProperty('JavaScript')
    });
  });
  describe('.getRepoCommits()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getRepoCommits(null, "task-js-testing")).toThrow(new Error('Specify author\'s userName to get repository commits'))
    });
    it('should throw exception when repoName parameter is not specified', () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      expect(() => gh.getRepoCommits("TetraMeister", null)).toThrow(new Error('Specify the repoName to get repository commits'))
    });
    it('should return an array as a response', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getRepoCommits('TetraMeister', 'task-js-testing');
      expect(Array.isArray(data)).toBe(true)
    });
    it('should return TetraMeister as an author of the repo', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getRepoCommits('TetraMeister', 'task-js-testing');
      expect(data[0].author.login).toBe('TetraMeister')
    });
    it('should return TetraMeister as an author of the latest commit', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getRepoCommits('TetraMeister', 'task-js-testing');
      expect(data[0].committer.login).toBe('TetraMeister')
    });
  })
})