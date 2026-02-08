

const urlViewer = (req, res, next) => {
  console.log('\n',req.method, '  👉  ', req.url)
  next()
}

module.exports = urlViewer