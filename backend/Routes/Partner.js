const express = require('express');
const router = express.Router();
const { addPartner, getPartners, getActivePartners, getPartnerById, deletePartner, updatePartner } = require('../Controllers/Partner');

router.post('/addPartner', addPartner);
router.get('/getPartners', getPartners);
router.get('/getActivePartners', getActivePartners);
router.get('/getPartnerById/:_id', getPartnerById);
router.delete('/deletePartner/:_id', deletePartner);
router.put('/updatePartner/:_id', updatePartner);

module.exports = router;
