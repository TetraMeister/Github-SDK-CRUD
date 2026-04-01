import GitHubSDK from "../GitHubSDK";

// beforeEach(() => {
//   global.fetch = jest.fn(() =>
//     Promise.resolve({
//       ok: true,
//       status: 201,
//     })
//   );
// });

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
    it('should return true to status.ok', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const resp = await gh.sendInvitation('task-js-testing', 'bogolubow');
      // expect(fetch).toHaveBeenCalledWith('https://api.github.com/repos/TetraMeister/task-js-testing/collaborators/bogolubow', expect.objectContaining({ method: 'PUT' }));
      expect(resp.ok).toBe(true);
    });
    it('should return proper url of fetch in response', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const resp = await gh.sendInvitation('task-js-testing', 'bogolubow');
      // expect(fetch).toHaveBeenCalledWith('https://api.github.com/repos/TetraMeister/task-js-testing/collaborators/bogolubow', expect.objectContaining({ method: 'PUT' }));
      expect(resp.url).toBe("https://api.github.com/repos/TetraMeister/task-js-testing/collaborators/bogolubow");
    })
  });
  describe('.getUser()', () => {
    it('should throw exception if parameter isn\'t set', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.getUser()).toThrow(new Error('Please specify the username to fetch information'));
    });
    it('should return login property same as searched userName', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getUser('TetraMeister');
      // expect(fetch).toHaveBeenCalledWith(`https://api.github.com/users/TetraMeister`, expect.objectContaining({ method: 'GET' }));
      expect(data.login).toBe('TetraMeister');
    });
  });
  describe('.getPublicReposList()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.getPublicReposList()).toThrow(new Error('userName parameter is not defined'));
    });
    it('should return an array as a response', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const data = await gh.getPublicReposList('TetraMeister');
      expect(Array.isArray(data)).toBe(true)
    })
  })
})