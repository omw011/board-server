let express = require("express");
let router = express.Router();
const mysql = require("mysql2");
const bodyParser = require("body-parser");

router.use(bodyParser.json());

//mysql 서버 접속 정보
const pool = mysql.createPool({
    connectionLimit: 50,
    waitForConnections: true,
    host: "localhost",
    port: "3306",
    database: 'board_react',
    user: "omw",
    password: "1234",
});

router.post("/", (req, res) => {
    const mybatisMapper = require("mybatis-mapper");
    let param = req.body;

    //mybatis mapper경로 설정
    mybatisMapper.createMapper(['./routes/models/' + param.mapper + '.xml']);
    let time = new Date();
    console.log('## ' + time + ' ##');
    console.log("\n Called Mapper Name  = " + param.mapper);

    let format = { language: 'sql', indent: '  ' };
    let query = mybatisMapper.getStatement(param.mapper, param.mapper_id, param, format);
    console.log("\n========= Node Mybatis Query Log Start =========");
    console.log("* mapper namespce : " + param.mapper + "." + param.mapper_id + " *\n");
    console.log(query + "\n");

    pool.getConnection(function (err, connection) {
        connection.query(query, function (error, results) {
            if (error) {
                console.log("db error************* : " + error);
            }
            let time = new Date();
            console.log('## ' + time + ' ##');
            console.log('## RESULT DATA LIST ## : \n', results);
            if (results != undefined) {
                string = JSON.stringify(results);
                let json = JSON.parse(string);
                if (req.body.crud == "select") {
                    res.send({ json });
                } else {
                    res.send({ code: 'success' });
                }
            } else {
                console.log('error!!');
                res.send({ code: 'error' });
            }
            
            connection.release();
            console.log("========= Node Mybatis Query Log End =========\n");
        });
    })
});

module.exports = router;