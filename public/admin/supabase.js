// Keep Decap's editor, file serialization and GitHub sign-in. Only the data backend changes.
const ProxyBackend = window.CMS.getBackend("proxy").BackendClass;
class SupabaseBackend extends ProxyBackend {
  constructor(config, options) {
    super(config, options);
    this.github = window.CMS.getBackend("github").init(config, options);
    this.versions = new Map();
  }
  authComponent() {
    return this.github.authComponent();
  }
  authenticate(credentials) {
    return this.github.authenticate(credentials);
  }
  restoreUser(user) {
    return this.github.restoreUser(user);
  }
  getToken() {
    return this.github.getToken();
  }
  logout() {
    this.versions.clear();
    return this.github.logout();
  }
  async request({ action, params }) {
    const path =
      params.path || params.dataFiles?.[0]?.path || params.paths?.[0];
    const response = await fetch(this.proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + (await this.getToken()),
      },
      body: JSON.stringify({
        action,
        params,
        version: this.versions.get(path),
      }),
    });
    const result = await response.json();
    if (!response.ok)
      throw Object.assign(
        new Error(result.error || "Could not contact the guide editor."),
        { status: response.status },
      );
    if (action === "getEntry" || action === "persistEntry")
      this.versions.set(path, result.file.id);
    if (action === "entriesByFolder") {
      for (const entry of result)
        if (!this.versions.has(entry.file.path))
          this.versions.set(entry.file.path, entry.file.id);
    }
    if (action === "deleteFiles") this.versions.delete(path);
    return result;
  }
  getMedia() {
    return this.request({ action: "listImages", params: {} });
  }
  getDeployPreview() {
    return Promise.resolve(null);
  }
  getNotes() {
    return Promise.resolve([]);
  }
  getPRMetadata() {
    return Promise.resolve(null);
  }
}
window.CMS.registerBackend("supabase", SupabaseBackend);
