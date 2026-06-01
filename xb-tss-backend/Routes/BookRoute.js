import express from 'express';
import { AddBook, UpdateBook, getBooks, getBookById, DeleteBook } from '../Controller/BookController.js';

const routes = express.Router();
routes.post('/addbooks' , AddBook);
routes.put('/books/:id' , UpdateBook);
routes.get('/books' , getBooks);
routes.get('/books/:id' , getBookById)
routes.delete('/books/:id' , DeleteBook)
export default routes;