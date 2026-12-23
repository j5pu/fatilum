const JSDOMEnvironment = require('@jest/environment-jsdom-abstract').default
const jsdom = require('jsdom')

// jest-environment-jsdom is pinned to an old jsdom; this uses the version in package.json.
module.exports = class extends JSDOMEnvironment {
  constructor(config, context) {
    super(config, context, jsdom)
  }
}
