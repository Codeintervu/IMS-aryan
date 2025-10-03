import { Notice } from "../model/AdminModels.js";

export async function createNotice(req, res) {
  try {
    const { title, content, audience } = req.body;
    const doc = await Notice.create({
      title,
      content,
      audience,
      published: false,
    });
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function publishNotice(req, res) {
  const doc = await Notice.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  doc.published = true;
  doc.publishedAt = new Date();
  await doc.save();
  return res.json(doc);
}

export async function unpublishNotice(req, res) {
  const doc = await Notice.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  doc.published = false;
  doc.publishedAt = undefined;
  await doc.save();
  return res.json(doc);
}
