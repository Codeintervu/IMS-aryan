import express from "express";

export function createCrudRouter(Model, options = {}) {
  const router = express.Router();
  const { listQuery = {}, projection, population } = options;

  // Create
  router.post("/", async (req, res) => {
    try {
      const doc = await Model.create(req.body);
      return res.status(201).json(doc);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  // List with pagination, sorting, and basic search
  router.get("/", async (req, res) => {
    try {
      const page = Math.max(parseInt(req.query.page || "1", 10), 1);
      const limit = Math.min(
        Math.max(parseInt(req.query.limit || "20", 10), 1),
        100
      );
      const skip = (page - 1) * limit;

      const sort = req.query.sort || "-createdAt"; // e.g., "name" or "-createdAt"

      // Basic text search on string fields (optional 'q')
      const q = (req.query.q || "").trim();
      let query = { ...listQuery };
      if (q) {
        // Build $or regex over string paths in schema
        const stringPaths = Object.entries(Model.schema.paths)
          .filter(([_, path]) => path.instance === "String")
          .map(([key]) => key);
        if (stringPaths.length) {
          query.$or = stringPaths.map((key) => ({
            [key]: { $regex: q, $options: "i" },
          }));
        }
      }

      const findQuery = Model.find(query, projection)
        .sort(sort)
        .skip(skip)
        .limit(limit);
      if (population) findQuery.populate(population);
      const [items, total] = await Promise.all([
        findQuery.exec(),
        Model.countDocuments(query),
      ]);
      return res.json({
        items,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  });

  // Read one
  router.get("/:id", async (req, res) => {
    try {
      const docQuery = Model.findById(req.params.id, projection);
      if (population) docQuery.populate(population);
      const doc = await docQuery.exec();
      if (!doc) return res.status(404).json({ error: "Not found" });
      return res.json(doc);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  // Update
  router.put("/:id", async (req, res) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) return res.status(404).json({ error: "Not found" });
      return res.json(doc);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  // Delete
  router.delete("/:id", async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ error: "Not found" });
      return res.json({ success: true });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  return router;
}
