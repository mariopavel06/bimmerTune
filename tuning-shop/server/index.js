const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/api/bookings", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      year,
      model,
      service,
      modifications,
      date,
      time,
      additional,
    } = req.body;

    const sql = `
      INSERT INTO bookings (
        full_name,
        email,
        phone,
        vehicle_year,
        vehicle_model,
        service,
        modifications,
        preferred_date,
        preferred_time,
        additional_message
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      email,
      phone,
      year,
      model,
      service,
      modifications,
      date,
      time,
      additional,
    ];

    const [result] = await pool.execute(sql, values);

    res.status(201).json({
      message: "Booking saved successfully",
      bookingId: result.insertId,
    });
  } catch (error) {
    console.error("Error saving booking:", error);

    res.status(500).json({
      message: "Something went wrong on the server",
    });
  }
});

app.post("/api/accounts", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zip,
      vehicle,
      password,
      confirmationPassword,
      terms,
      promotionalEmails,
    } = req.body;

    if (password !== confirmationPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    if (!terms) {
      return res.status(400).json({
        message: "You must accept the Terms of Service and Privacy Policy",
      });
    }


    const sql = `
            INSERT INTO accounts (
                first_name,
                last_name,
                email,
                phone,
                street_address,
                city,
                state,
                zip_code,
                vehicles,
                password_hash,
                terms_accepted,
                promotional_emails
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

    const values = [
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zip,
      vehicle,
      password,
      terms === "on",
      promotionalEmails === "on",
    ];

    const [result] = await pool.execute(sql, values);

    res.status(201).json({
      message: "Account created successfully",
      accountId: result.insertId,
    });
  } catch (error) {
    console.log("Error creating account:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "An account with this email already exists",
      });
    }

    res.status(500).json({
      message: "Something went wrong on the server",
    });
  }
});

app.get("/api/bookings", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM bookings ORDER BY id DESC",
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      message: "Could not fetch bookings",
    });
  }
});

app.get("/api/accounts", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT
        id,
        first_name,
        last_name,
        email,
        phone,
        street_address,
        city,
        state,
        zip_code,
        vehicles,
        password_hash,
        terms_accepted,
        promotional_emails,
        created_at
      FROM accounts
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (error) {
    console.error("Error fetching accounts:", error);

    res.status(500).json({
      message: "Could not fetch accounts",
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
