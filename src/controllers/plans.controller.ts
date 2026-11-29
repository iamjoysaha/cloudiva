import type { Request, Response, NextFunction } from "express";
import z from "zod";

const createPlan = async (req: Request, res: Response) => {
  try {
  } catch (error: unknown) {
    console.error("Error occurred => createPlan function: ", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        status_code: 400,
        message: error.issues[0]?.message,
      });
    }

    res.status(400).json({ success: false, status_code: 400, message: error });
  }
};

export { createPlan };
