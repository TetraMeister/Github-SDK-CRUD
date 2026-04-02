import GitHubSDK from "./GitHubSDK";

function init() {
  const gh = new GitHubSDK("TetraMeister", process.env.GITHUB_TOKEN);
};

document.addEventListener('DOMContentLoaded', init);