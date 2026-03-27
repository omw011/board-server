var express = require('express');
var router = express.Router();

const bodyParser = require('body-parser');

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// Mysql Api 모듈(CRUD)
var dbconnect_module = require('./dbconnect_module');
router.post('/', (req, res, next) => {

  var type = req.query.type;
  if (type == 'list') {
    //게시판 리스트 조회
    try {
      //Mysql 쿼리 호출 정보 입력
      req.body.mapper = 'boardMapper';//mybatis xml 파일명
      req.body.crud = 'select';//select, insert, update, delete 중에 입력
      req.body.mapper_id = 'selectList';
      next(); // 다음 라우터(dbconnect_module)로 request를 전달
    } catch (error) {
      console.log("Module > select error : " + error);
    }
  } else if (type == 'insert') {
    console.log('Type: insert');
    try {
      req.body.mapper = 'boardMapper';//mybatis xml 파일명
      req.body.crud = 'insert';//select, insert, update, delete 중에 입력
      req.body.mapper_id = 'insertArticle';
      next(); // 다음 라우터(dbconnect_module)로 request를 전달
    } catch (error) {
      console.log("Module > insert error : " + error);
    }
  } else if (type == 'update') {
    console.log('Type: update');
    try {
      req.body.mapper = 'boardMapper';//mybatis xml 파일명
      req.body.crud = 'update';//select, insert, update, delete 중에 입력
      req.body.mapper_id = 'updateArticle';
      next(); // 다음 라우터(dbconnect_module)로 request를 전달
    } catch (error) {
      console.log("Module > update error : " + error);
    }
  } else if (type == 'delete') {
    console.log('Type: delete');
    try {
      req.body.mapper = 'boardMapper';//mybatis xml 파일명
      req.body.crud = 'delete';//select, insert, update, delete 중에 입력
      req.body.mapper_id = 'deleteArticle';
      next(); // 다음 라우터(dbconnect_module)로 request를 전달
    } catch (error) {
      console.log("Module > delete error : " + error);
    }
  }
}, dbconnect_module);

module.exports = router;
