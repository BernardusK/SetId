function splitUrl(url) {
  let path = url.split('/');
  if (path[1] === '')
    return '/';
  return '/' + path[1];
};
function debounce(func, sleep) {
  let timeout;
  return function(...args) {
    console.log(args);
    const context = this;
    clearTimeout(sleep);
    timeout = setTimeout(() => func.apply(context, args), sleep);
  }
}
function isObjectEmpty(obj) {
  return Object.keys(obj).length === 0
}
function camelCase(str) {
  return str
    .replace(/\s(.)/g, function($1) { return $1.toUpperCase(); })
    .replace(/\s/g, '')
    .replace(/^(.)/, function($1) { return $1.toLowerCase(); });
}
module.exports = {
  splitUrl,
  isObjectEmpty,
  camelCase
}