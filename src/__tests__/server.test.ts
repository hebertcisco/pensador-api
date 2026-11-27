import { PORT } from '../src/shared/constants';

describe('server entry point', () => {
  it('starts on the configured port and logs its address', () => {
    const listen = jest.fn();
    jest.doMock('../src', () => ({ __esModule: true, default: { listen } }));
    const log = jest.spyOn(console, 'log').mockImplementation();

    jest.isolateModules(() => {
      require('../src/server');
    });

    expect(listen).toHaveBeenCalledWith(PORT, expect.any(Function));
    const onListening = listen.mock.calls[0][1] as () => void;
    onListening();

    expect(log).toHaveBeenCalledWith(
      `Server running at port http://localhost:${PORT}`
    );
    log.mockRestore();
  });
});
