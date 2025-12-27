import { Router, Request, Response } from "express";
import { pool } from "../database";

// create the resource router
const router = Router();

// CREATE Resource Function
router.post("/", async (req: Request, res: Response) => {
  const { resource_name, resource_description } = req.body;

  const result = await pool.query(
    "INSERT INTO resources (resource_name, resource_description) VALUES ($1, $2) RETURNING *",
    [resource_name, resource_description]
  );

  res.status(201).json(result.rows[0]);
});

// GET Resources Function
router.get("/", async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM resources");

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "No Resource Found" });
  }

  res.json(result.rows);
});

// GET Resource by ID Function
router.get("/:id", async (req: Request, res: Response) => {
  const result = await pool.query(
    "SELECT * FROM resources WHERE resource_id = $1",
    [req.params.id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Resource not found" });
  }

  res.json(result.rows[0]);
});

// UPDATE Resource Function by ID
router.put("/:id", async (req: Request, res: Response) => {
  const { resource_name, resource_description } = req.body;

  await pool.query(
    "UPDATE resources SET resource_name = $1, resource_description = $2 WHERE resource_id = $3",
    [resource_name, resource_description, req.params.id]
  );

  res.json({ message: "Resource Updated successfully" });
});

// DELETE Resource Function by ID
router.delete("/:id", async (req: Request, res: Response) => {
  await pool.query(
    "DELETE FROM resources WHERE resource_id = $1",
    [req.params.id]
  );

  res.json({ message: "Resource Deleted successfully" });
});

export default router;
