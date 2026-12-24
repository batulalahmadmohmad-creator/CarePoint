import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import cookieParser from"cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
  }),
);

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password,role } = req.body;

  const hashedPass = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash,role)
     VALUES ($1, $2, $3,$4)`,
    [name, email, hashedPass,role]
  );

  res.status(201).json({
    message: "User registered successfully"
  });
});
app.post("/api/auth/login", async ( req,res) => {
    const {email,password} = req.body;
    const result = await pool.query(
        "SELECT *FROM users WHERE email = $1",
        [email]
    );
    const user = result.rows[0];

    if(!user|| !(await bcrypt.compare(password,user.password_hash)))
        return res.status(401).json({ message:"Email or password is wrong"});



    const token = jwt.sign(
    { id: user.id, },
    process.env.JWT_SECRET,
    { expiresIn: "2h" },
  );

  res.cookie("carepoint_token",token,{
    httpOnly: true,
    sameSite: "lax",



  });

  res.json({
    id:user.id,
    name: user.name,

});
  });

  function auth (req,res,next) {
    const token =req.cookies.carepoint_token;
    if(!token){
        return res.status(401).json({ message:"please login"});
        }
    
    jwt.verify(token, process.env.JWT_SECRET,(error,user) => {
        if(error){
            return res.status(401).json({ message:"Invalid session"});


        }
        req.user =user;
        next();
        });
    }


app.get("/api/auth/me", auth,async (rwq,res) => {
    const result =await pool.query(
        "SELECT id,name,email,role FROM users WHERE id =$1",
        [req.user.id] 

    );
    if (!result.rows [0]){
        return res.status (404).json({
            message:"User not found" 

        });
    }
    res.json(result.rows [0]);
});

app.get("/api/doctors", async (req, res) => {
    const{ specialty}= req.query;
    let result;
    if(specialty){
        result = await pool.query(
            "SELECT * FROM doctors WHERE specialty ILIKE $1",
            [`%${specialty}%`]
        );
        
    } else {
        result = await pool.query(
            " SELECT * FROM doctors"

        );
    }
    const slots = await pool.query(
        `SELECT *FROM slots
        WHERE estarts_at > NOW()
        AND id NOT IN ( SELECT slot_id FROM appointments)`
        
    );
    res.json({
        doctors: result.rows,
        slots: slots.rows


    });
});
app.get("/api/appointments",auth,async (req,res) => {
    const result = await pool.query(
        `SELECT appointments.id,
                doctors.name AS doctor_name,
                doctors.specialty,
                slots.starts_at,
                appointments.reason
            FROM appointments
            JOIN slots ON appointments.slot_id = slots.id
            JOIN doctors ON slots.doctor_id =doctors.id
            WHERE appointments.user_id = $1`,
            [req.user.id]   
    );
    res.json(result.rows);
});


app.post("/api/appointments", auth, async (req,res) => {
    const { slot_id,reason} = req.body;

    const result = await pool.query(

        `INSERT INTO appointments (user_id, slot_id,reason)
        SELECT $1, id, $3 FROM slots 
        WHERE id = $2 AND starts_at > NOW ()
        ON CONFLICT (slot_id) DO NOTHING
        RETURNING * `, 
        [ req.user.id, slot_id, reason]
        );
    if (result.rows.length === 0){
        return res.status(400).json({
            message: "Slot unavailable"

            
        });

    }
    res.status(201).json( result.rows[0]);
});

app.listen (3000,() => { 
    console.log ("server is running on port 3000");

});
