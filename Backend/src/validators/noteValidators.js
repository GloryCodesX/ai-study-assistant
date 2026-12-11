const { z } = require("zod");

const createNoteSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  content: z.string().max(10000).optional(),
  pinned: z.boolean().optional(),
});

const updateNoteSchema = createNoteSchema
  .partial()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Provide at least one field to update",
  });

module.exports = { createNoteSchema, updateNoteSchema };