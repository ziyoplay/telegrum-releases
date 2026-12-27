// Stands in for modules the demo must not run: the service worker and the login sync with t.me
const noop = () => undefined;

export {
  noop as forceWebsync, noop as stopWebsync, noop as startWebsync, noop as clearWebsync,
};
