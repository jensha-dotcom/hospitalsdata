const express = require("express");
const cors = require("cors");
const { sql, connectDB } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Connect SQL Server
connectDB();

// ======================
// GET - Read All Doctors
// ======================
app.get("/doctors", async (req, res) => {

    try {

        const result = await sql.query(
            "SELECT * FROM Doctordetails"
        );

        res.json(result.recordset);

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// GET - Search Doctor By Name
// ======================
app.get("/doctors/search/:name", async (req, res) => {

    try {

        const name = req.params.name;

        const result = await sql.query`
            SELECT * FROM Doctordetails
            WHERE DoctorName LIKE ${'%' + name + '%'}
        `;

        if (result.recordset.length === 0) {
            return res.status(404).send("No Doctor Found");
        }

        res.json(result.recordset);

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// POST - Add Appointment
// ======================
app.post("/api/appointments", async (req, res) => {

    try {

        const {
            DoctorID,
            PatientName,
            AppointmentDate,
            AppointmentTime
        } = req.body;

        const query = `
            INSERT INTO Appointments
            (
                DoctorID,
                PatientName,
                AppointmentDate,
                AppointmentTime
            )
            VALUES
            (
                ${DoctorID},
                '${PatientName}',
                '${AppointmentDate}',
                '${AppointmentTime}'
            )
        `;

        await sql.query(query);

        res.status(201).json({
            message: "Appointment added successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error adding appointment",
            error: error.message
        });

    }

});

// ======================
// GET - Read All Appointments
// ======================
app.get("/api/appointments", async (req, res) => {

    try {

        const result = await sql.query(
            "SELECT * FROM Appointments"
        );

        res.json(result.recordset);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching appointments",
            error: error.message
        });

    }

});
// ======================
// GET - Read One Doctor
// ======================
app.get("/doctors/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const result = await sql.query`
            SELECT * FROM Doctordetails
            WHERE DoctorID = ${id}
        `;

        if (result.recordset.length === 0) {
            return res.status(404).send("Doctor Not Found");
        }

        res.json(result.recordset);

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// POST - Add Doctor
// ======================
app.post("/doctors", async (req, res) => {

    try {

        const {
            DoctorID,
            DoctorName,
            Specialization,
            Experience,
            Fees
        } = req.body;

        await sql.query`
            INSERT INTO Doctordetails
            (
                DoctorID,
                DoctorName,
                Specialization,
                Experience,
                Fees
            )
            VALUES
            (
                ${DoctorID},
                ${DoctorName},
                ${Specialization},
                ${Experience},
                ${Fees}
            )
        `;

        res.send("Doctor Added Successfully");

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// PUT - Update Doctor
// ======================
app.put("/doctors/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const {
            DoctorName,
            Specialization,
            Experience,
            Fees
        } = req.body;

        await sql.query`
            UPDATE Doctordetails
            SET
                DoctorName = ${DoctorName},
                Specialization = ${Specialization},
                Experience = ${Experience},
                Fees = ${Fees}
            WHERE DoctorID = ${id}
        `;

        res.send("Doctor Updated Successfully");

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// PATCH - Update Partial Doctor
// ======================
app.patch("/doctors/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const {
            DoctorName,
            Specialization,
            Experience,
            Fees
        } = req.body;

        const result = await sql.query`
            SELECT * FROM Doctordetails
            WHERE DoctorID = ${id}
        `;

        if (result.recordset.length === 0) {
            return res.status(404).send("Doctor Not Found");
        }

        const oldDoctor = result.recordset[0];

        await sql.query`
            UPDATE Doctordetails
            SET
                DoctorName = ${DoctorName || oldDoctor.DoctorName},
                Specialization = ${Specialization || oldDoctor.Specialization},
                Experience = ${Experience || oldDoctor.Experience},
                Fees = ${Fees || oldDoctor.Fees}
            WHERE DoctorID = ${id}
        `;

        res.send("Doctor Patched Successfully");

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// DELETE - Delete Doctor
// ======================
app.delete("/doctors/:id", async (req, res) => {

    try {

        const id = req.params.id;

        await sql.query`
            DELETE FROM Doctordetails
            WHERE DoctorID = ${id}
        `;

        res.send("Doctor Deleted Successfully");

    } catch (err) {

        res.status(500).send(err.message);

    }

});

// ======================
// Home
// ======================
app.get("/", (req, res) => {

    res.send("Hospital API is Running");

});

// ======================
// Server
// ======================
const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});