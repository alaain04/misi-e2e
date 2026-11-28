const _ = require('lodash');

const DEFAULTS = { title: 'Untitled', tags: [], meta: { lang: 'en', draft: false } };

// Fill missing fields (deeply) from the defaults without touching the input.
function normalize(doc) {
  return _.defaultsDeep({}, doc, DEFAULTS);
}

const page = _.template(
  '<h1><%- title %></h1><p lang="<%- meta.lang %>"><%- fmt.tags(tags) %></p>',
  { imports: { fmt: { tags: (tags) => tags.join(', ') } } },
);

function render(doc) {
  return page(normalize(doc));
}

function publicFields(doc) {
  return _.pick(normalize(doc), ['title', 'tags']);
}

module.exports = { normalize, render, publicFields };
