import express from 'express'
import cors from 'cors'
import ErrorHandler from './src/middlewares/ErrorHandler.js'
import userRouter from './src/modules/users/user.route.js'
import menuRouter from './src/modules/menus/menu.route.js'
import session from 'express-session'
import connectPgSimple from 'connect-pg-simple'
import pool from './src/config/db.js'
const app = express()

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))

const PgSession = connectPgSimple(session)
app.use(
  session({
    store: new PgSession({
      pool: pool,
      tableName: 'session',
    }),
    secret: process.env.SESSION_SECRET as string,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // ১ দিন
      httpOnly: true,
      sameSite: 'none', 
    },
  })
);

app.use(express.json())

app.use("/api/auth", userRouter);
app.use("/api/admin", userRouter);
app.use("/api/menus", menuRouter)
// app.use("/api/auth/", userRouter);
app.use(ErrorHandler)
export default app;
