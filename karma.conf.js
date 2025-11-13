module.exports = function(config) {
  config.set({
    frameworks: ['jasmine'],
    files: ['tests/**/*.spec.js'],
    preprocessors: { 'tests/**/*.spec.js': ['webpack'] },
    webpack: {
      mode: 'development',
      module: { rules: [{ test:/\.jsx?$/, use:{ loader:'babel-loader', options:{ presets:['@babel/preset-react'] }}}] }
    },
    reporters: ['progress','coverage'],
    coverageReporter: { type:'html', dir:'coverage/' },
    browsers: ['ChromeHeadless'],
    singleRun: true
  })
}
