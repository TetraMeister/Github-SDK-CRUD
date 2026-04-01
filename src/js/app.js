import GitHubSDK from "./GitHubSDK";

async function init() {
  const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
};

document.addEventListener('DOMContentLoaded', init);