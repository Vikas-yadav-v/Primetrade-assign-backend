import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(2),
  status: z.enum(["pending", "done"]).optional()
});
