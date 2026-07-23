const sql = require("mssql");

const config = {
    user: "sa",
    password: "jensha12",
    server: "localhost",
    database: "HospitalsDB",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};
async function connectDB() {
    try {
        await sql.connect(config);
        console.log("Connected to SQL Server");
    } catch (err) {
        console.log(err);
    }
}

module.exports = { sql, connectDB };