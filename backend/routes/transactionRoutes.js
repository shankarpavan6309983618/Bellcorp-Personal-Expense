
const router = require('express').Router();
const Transaction = require('../models/Transaction');

router.post('/', async (req, res) => {
    const t = await Transaction.create(req.body);
    res.json(t);
});

router.get('/:userId', async (req, res) => {
    const data = await Transaction.find({ userId: req.params.userId });
    res.json(data);
});

router.put('/:id', async (req, res) => {
    const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

router.delete('/:id', async (req, res) => {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json("Deleted");
});

module.exports = router;
