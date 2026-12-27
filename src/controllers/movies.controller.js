const moviesModel = require('../models/movies.model');

async function getAll(req, res, next) {
  try {
    const { genre } = req.query;
    const filter = genre ? { genre } : null;
    const records = await moviesModel.findAll(filter);
    res.status(200).json({ count: records.length, data: records });
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const record = await moviesModel.findById(req.params.id);
    if (!record) return res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
    res.status(200).json({ data: record });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const record = await moviesModel.create(req.body);
    res.set('Location', `/api/movies/${record.id}`);
    res.status(201).json({ data: record });
  } catch (err) { next(err); }
}

async function replace(req, res, next) {
  try {
    const record = await moviesModel.update(req.params.id, req.body, { partial: false });
    if (!record) return res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
    res.status(200).json({ data: record });
  } catch (err) { next(err); }
}

async function patch(req, res, next) {
  try {
    const record = await moviesModel.update(req.params.id, req.body, { partial: true });
    if (!record) return res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
    res.status(200).json({ data: record });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const deleted = await moviesModel.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
    res.status(204).end();
  } catch (err) { next(err); }
}

module.exports = { getAll, getById, create, replace, patch, remove };