import express from 'express';
import { registerAdmin, loginAdmin, verifyAdminToken, getAdminMe } from '../Controller/Admin.js';

const route = express.Router();

route.post('/admin/register', registerAdmin);
route.post('/admin/login', loginAdmin);
route.get('/admin/me', verifyAdminToken, getAdminMe);

export default route;
