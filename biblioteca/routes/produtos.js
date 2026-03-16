var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'AGATHA LINDA' });
});

/* GET home page. */
router.get('/livros', function(req, res, next) {
  res.render('livros', { title: 'Seus livros aqui' });
});

module.exports = router;
