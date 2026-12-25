const mysql=require("mysql2/promise");

const db=mysql.createPool(
    {
        host:"localhost",
        user:"root",
        password:"shubham",
        database:"course_management"
    }
);

module.exports=db;