import 'dotenv/config';
import { application, PORT } from '.';

application.listen(PORT, (): void =>
  console.log(`Server running at port http://localhost:${PORT}`)
);
