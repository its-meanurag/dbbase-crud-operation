import express from 'express';
import { getProperty, getProperties, updateProperty, deleteProperty,createProperty } from '../controllers/propertyController.js';

const router=express.Router();


router.get("/", getProperties);
router.get("/:id", getProperty);
router.post("/", createProperty);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);






export default router;




 