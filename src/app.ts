import express, { Express } from "express";
import bodyParser from "body-parser";
import budgetsRouter from "./routes/budgets";
import expensesRouter from "./routes/expenses";

const app: Express = express();

app.use(bodyParser.json());
app.use("/api/budgets", budgetsRouter);
app.use("/api/expenses", expensesRouter);

export default app;
