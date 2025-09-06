module.exports = (req, res, next) => {
  if (req.user && req.user.agency) {
    req.query.agency = req.user.agency;
  }
  next();
};