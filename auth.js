const jwt = require('jsonwebtoken');
const SECRET = 'change_this_secret_in_production';

module.exports = (req, res, next) => {
  const auth = req.header('Authorization');
  if(!auth) return res.status(401).json({error:'Missing token'});
  const token = auth.replace('Bearer ', '');
  try{
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch(e){
    res.status(401).json({error:'Invalid token'});
  }
};
