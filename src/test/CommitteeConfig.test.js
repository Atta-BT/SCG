import { describe, it, expect } from 'vitest';
import getCommitteeConfig from '../components/committee/CommitteeConfig';

describe('getCommitteeConfig', () => {
  describe('isHighValue threshold', () => {
    it('should mark amount >= 200000 as high value', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 200000 });
      expect(config.isHighValue).toBe(true);
    });

    it('should mark amount > 200000 as high value', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 500000 });
      expect(config.isHighValue).toBe(true);
    });

    it('should mark amount < 200000 as not high value', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 150000 });
      expect(config.isHighValue).toBe(false);
    });

    it('should mark amount = 199999 as not high value', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 199999 });
      expect(config.isHighValue).toBe(false);
    });

    it('should handle zero amount', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 0 });
      expect(config.isHighValue).toBe(false);
    });
  });

  describe('requireAllCommittee', () => {
    it('should require all committee members for high value jobs', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 200000 });
      expect(config.requireAllCommittee).toBe(true);
    });

    it('should not require all committee members for low value jobs', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      expect(config.requireAllCommittee).toBe(false);
    });
  });

  describe('roles configuration', () => {
    it('should always return 5 roles', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      expect(config.roles).toHaveLength(5);
    });

    it('should have manager as first role and always required', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      const manager = config.roles[0];
      expect(manager.key).toBe('manager');
      expect(manager.required).toBe(true);
      expect(manager.locked).toBe(true);
    });

    it('should have unitManager as second role and always required', () => {
      const config = getCommitteeConfig({ mode: 'urgent', amount: 50000 });
      const unitManager = config.roles[1];
      expect(unitManager.key).toBe('unitManager');
      expect(unitManager.required).toBe(true);
      expect(unitManager.locked).toBe(false);
    });

    it('should have engineer as third role and always required', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 50000 });
      const engineer = config.roles[2];
      expect(engineer.key).toBe('engineer');
      expect(engineer.required).toBe(true);
    });

    it('should make service role required only for high value jobs', () => {
      const lowValue = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      expect(lowValue.roles[3].key).toBe('service');
      expect(lowValue.roles[3].required).toBe(false);

      const highValue = getCommitteeConfig({ mode: 'normal', amount: 200000 });
      expect(highValue.roles[3].key).toBe('service');
      expect(highValue.roles[3].required).toBe(true);
    });

    it('should make purchasing role required only for high value jobs', () => {
      const lowValue = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      expect(lowValue.roles[4].key).toBe('purchasing');
      expect(lowValue.roles[4].required).toBe(false);

      const highValue = getCommitteeConfig({ mode: 'normal', amount: 250000 });
      expect(highValue.roles[4].key).toBe('purchasing');
      expect(highValue.roles[4].required).toBe(true);
    });

    it('should have options arrays for all roles', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      config.roles.forEach((role) => {
        expect(Array.isArray(role.options)).toBe(true);
        expect(role.options.length).toBeGreaterThan(0);
      });
    });
  });

  describe('return value structure', () => {
    it('should return mode and amount as passed in', () => {
      const config = getCommitteeConfig({ mode: 'urgent', amount: 85000 });
      expect(config.mode).toBe('urgent');
      expect(config.amount).toBe(85000);
    });

    it('should return all expected keys', () => {
      const config = getCommitteeConfig({ mode: 'normal', amount: 100000 });
      expect(config).toHaveProperty('mode');
      expect(config).toHaveProperty('amount');
      expect(config).toHaveProperty('isHighValue');
      expect(config).toHaveProperty('requireAllCommittee');
      expect(config).toHaveProperty('roles');
    });
  });
});
