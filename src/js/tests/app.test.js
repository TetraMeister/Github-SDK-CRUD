import GitHubSDK from "../GitHubSDK";

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      status: 201,
    })
  );
});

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
    it('should call fetch with accurate url and "PUT" method', async () => {
      const gh = new GitHubSDK('TetraMeister', process.env.GITHUB_TOKEN);
      const resp = await gh.sendInvitation('task-js-testing', 'bogolubow');

      expect(fetch).toHaveBeenCalledWith('https://api.github.com/repos/TetraMeister/task-js-testing/collaborators/bogolubow', expect.objectContaining({ method: 'PUT' }));
      expect(resp.ok).toBe(true);
    })
  })
})