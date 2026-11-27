import 'dotenv/config';
import application from '.';
import { PORT } from './shared/constants';

application.listen(PORT, (): void =>
  console.log(`Server running at port http://localhost:${PORT}`)
);
