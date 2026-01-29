
const express = require('express');
const router = express.Router();

const {
    getUser, 
    createUser,
    getUserId
    } = require('../controllers/userControllers');

    router.get('/', getUser);
    router.post('/', createUser);
    router.get('/:id', getUserId);

    module.exports = router;