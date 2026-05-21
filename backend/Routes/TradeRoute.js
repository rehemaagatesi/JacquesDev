import express from 'express'
import { createTrade, deleteTrade, gettrade, gettradeById } from '../Controller/TradeCount.js';

export const Route = express.Router();
             Route.post('/addtrade' , createTrade)
             Route.get('/trades' , gettrade)
             Route.get('/trade/:id' , gettradeById)
             Route.delete('/delete/trade/:id' , deleteTrade)