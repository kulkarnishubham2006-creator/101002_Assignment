const db=require("./db");

async function getAllUsers(){
    const[rows]=await db.query("select * from users");
    return rows;
}



async function getUserById(userId){
    const[rows] = await db.query(
        "select * from users where userId = ?",[userId]);
    return rows[0] || null;
}



async function createUser(
    name,email,password,phone,designation,role
){
    const[result]=await db.query(
        `insert into users
        (name,email,password,phone,designation,role)
        values(?,?,?,?,?,?)`,[name,email,password,phone,designation,role]);
    return result.insertId;
}



async function updateUser(userId, name, phone, designation) {
    const [result] = await db.query(
        `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE userId = ?`,
        [name, phone, designation, userId]);
    return result.affectedRows;
}


async function updateUserStatus(userId, status) {
    const [result] = await db.query(
        "UPDATE users SET status = ? WHERE userId = ?",
        [status, userId]
    );
    return result.affectedRows;
}


async function deleteUser(userId) {
    const [result] = await db.query(
        "DELETE FROM users WHERE userId = ?",
        [userId]
    );
    return result.affectedRows;
}

async function getUserByEmail(email) {
    const [rows] = await db.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );
    return rows[0] || null;
}




module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};