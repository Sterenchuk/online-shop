import { UnauthorizedException } from '@nestjs/common';
import { RefreshTokenRepository } from './refresh-token.repository';
import { RefreshTokenService } from './refresh-token.service';

describe('RefreshTokenService', () => {
  let service: RefreshTokenService;
  let repo: jest.Mocked<RefreshTokenRepository>;
  beforeEach(() => {
    repo = { findByUserId: jest.fn(), upsertByUserId: jest.fn(), findByHash: jest.fn(), deleteByUserId: jest.fn() } as any;
    service = new RefreshTokenService(repo);
  });

  it('delegates lookup, rotation and revocation', async () => {
    const expires = new Date();
    await service.getByUserId('u1');
    await service.rotate('u1', 'hash', expires);
    await service.revoke('u1');
    expect(repo.findByUserId).toHaveBeenCalledWith('u1');
    expect(repo.upsertByUserId).toHaveBeenCalledWith('u1', 'hash', expires);
    expect(repo.deleteByUserId).toHaveBeenCalledWith('u1');
  });

  it('rejects unknown refresh tokens', async () => {
    repo.findByHash.mockResolvedValue(null as any);
    await expect(service.getByToken('missing')).rejects.toBeInstanceOf(UnauthorizedException);
    repo.findByHash.mockResolvedValue({ id: 't1' } as any);
    await expect(service.getByToken('hash')).resolves.toEqual({ id: 't1' });
  });
});
