import express from "express";
import { supabase } from "../supabaseClient.js";

const router = express.Router();

// GET all activities
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("activities")
      .select("*");

    if (error) throw error;

    res.json(data);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

export const activitiesRouter = router;