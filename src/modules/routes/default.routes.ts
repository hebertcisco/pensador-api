import { Router } from 'express';
import type { Request, Response } from 'express';

import statusController from '../controllers/status.controller';

const DefaultRoute = Router();

DefaultRoute.get('/', async (_req: Request, res: Response) => {
  await statusController.show(res);
});
export default DefaultRoute;
