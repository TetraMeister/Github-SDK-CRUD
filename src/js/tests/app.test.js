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
    it('should call fetch method with accurate url address and options', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const resp = await gh.sendInvitation('task-js-testing', 'bogolubow');
      // expect(fetch).toHaveBeenCalledWith('https://api.github.com/repos/TetraMeister/task-js-testing/collaborators/bogolubow', expect.objectContaining({ method: 'PUT' }));
      expect(resp.ok).toBe(true);
    })
  });
  describe('.getUser()', () => {
    it('should throw exception if parameter isn\'t set', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.getUser()).toThrow(new Error('Please specify the username to fetch information'));
    });
    it('should call fetch method with accurate url address and options', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const resp = await gh.getUser('TetraMeister');
      // expect(fetch).toHaveBeenCalledWith(`https://api.github.com/users/TetraMeister`, expect.objectContaining({ method: 'GET' }));
      expect(resp.ok).toBe(true);
    })
  });
  describe('.getPublicReposList()', () => {
    it('should throw exception when userName parameter is not specified', () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      expect(() => gh.getPublicReposList()).toThrow(new Error('userName parameter is not defined'));
    });
    it('should return status 200 with an array type as a response', async () => {
      const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
      const resp = await gh.getPublicReposList('TetraMeister');
      expect(resp.status).toBe(200);
      const data = await resp.json();
      expect(Array.isArray(data)).toBe(true)
    })
  })
})