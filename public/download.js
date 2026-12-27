// Points the buttons at the newest installer. If GitHub does not answer, they keep opening the releases page.
fetch('https://api.github.com/repos/ziyoplay/telegrum-releases/releases/latest')
  .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
  .then(({ tag_name: tag, assets }) => {
    const installer = assets.find(({ name }) => /^Telegrum-Setup-.*\.exe$/.test(name));
    if (!installer) return;
    document.querySelectorAll('[data-download]').forEach((link) => { link.href = installer.browser_download_url; });
    document.querySelector('[data-version]').textContent
      = `Versiya ${tag.replace(/^v/, '')}, ${Math.round(installer.size / 1048576)} MB. Windows 10 va 11 uchun, bepul`;
  })
  .catch(() => {});
