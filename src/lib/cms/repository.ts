export function repository() {
  const { CMS_GITHUB_REPO, VERCEL_GIT_REPO_OWNER, VERCEL_GIT_REPO_SLUG } =
    process.env;
  const repo =
    CMS_GITHUB_REPO ||
    (VERCEL_GIT_REPO_OWNER &&
      VERCEL_GIT_REPO_SLUG &&
      VERCEL_GIT_REPO_OWNER + "/" + VERCEL_GIT_REPO_SLUG);
  return repo && /^[\w-]+\/[\w.-]+$/.test(repo) ? repo : "";
}
