import { BadRequestException } from '@nestjs/common';
import { ActionTokenRepository } from './action-token.repository';
import { ActionTokenService } from './action-token.service';

describe('ActionTokenService', () => {
  let service: ActionTokenService;
  let repo: jest.Mocked<ActionTokenRepository>;
  beforeEach(() => {
    repo = { deleteByUserId: jest.fn(), create: jest.fn(), findByHash: jest.fn(), deleteById: jest.fn() } as any;
    service = new ActionTokenService(repo);
  });

  it('replaces existing action tokens and returns a raw token', async () => {
    const result = await service.createForUser('u1', 'EMAIL_VERIFY' as any);
    expect(result.rawToken).toHaveLength(64);
    expect(result.expiresAt.getTime()).toBeGreaterThan(Date.now());
    expect(repo.deleteByUserId).toHaveBeenCalledWith('u1');
    expect(repo.create).toHaveBeenCalledWith('u1', expect.objectContaining({ type: 'EMAIL_VERIFY', tokenHash: expect.any(String) }));
  });

  it('consumes a valid token once and rejects missing or expired tokens', async () => {
    const record = { id: 't1', expiresAt: new Date(Date.now() + 60_000) } as any;
    repo.findByHash.mockResolvedValue(record);
    await expect(service.consumeToken('raw')).resolves.toBe(record);
    expect(repo.deleteById).toHaveBeenCalledWith('t1');
    repo.findByHash.mockResolvedValue(null as any);
    await expect(service.consumeToken('bad')).rejects.toBeInstanceOf(BadRequestException);
    repo.findByHash.mockResolvedValue({ id: 'expired', expiresAt: new Date(0) } as any);
    await expect(service.consumeToken('old')).rejects.toBeInstanceOf(BadRequestException);
  });
});
