const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/studentController');

// Upsert marks for one student (create if new, update specific term/examType if existing)
router.post('/upsert', ctrl.upsertMarks);

// Flat-format reads (compatible with existing reports / frontend)
router.get('/',                                   ctrl.getAll);
router.get('/exam/:examType',                     ctrl.getByExamType);
router.get('/class/:className',                   ctrl.getByClass);
router.get('/class/:className/exam/:examType',    ctrl.getByClassAndExamType);

// Raw record access
router.get('/:id',    ctrl.getById);
router.delete('/:id', ctrl.deleteRecord);

module.exports = router;
