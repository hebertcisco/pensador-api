import express from 'express';
import { App } from './app';

const application: express.Application = new App().application;

export { application };
export default application;
