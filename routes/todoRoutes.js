const express = require('express');
const router = express.Router();
const todoModel = require('../models/todoModel');

router.get('/', (req, res) => {
    const todos = todoModel.getAll();
    res.render('index', { todos });
});

router.post('/add', (req, res) => {
    todoModel.add(req.body.newItem);
    res.redirect('/');
});

router.post('/delete', (req, res) => {
    todoModel.delete(req.body.id);
    res.redirect('/');
});

module.exports = router;