import type { Query, SDKRateLimitInfo } from '@anthropic-ai/claude-agent-sdk';
import type { UsageLimit } from '@claude-office/shared';
import type { FastifyBaseLogger } from 'fastify';
import type { EventBusService } from '@/services/event-bus.service.ts';
import { ErrorUtil } from '@/utils/error.util.ts';

export class UsageLimitService {
  private static readonly secondsLimit = 1e12;
  private static readonly msPerSecond = 1000;
  private static readonly usageMethod = 'usage_EXPERIMENTAL_MAY_CHANGE_DO_NOT_RELY_ON_THIS_API_YET';

  private readonly limits = new Map<string, UsageLimit>();
  private readonly refreshing = new Set<string>();

  constructor(
    private readonly eventBusService: EventBusService,
    private readonly log: FastifyBaseLogger,
  ) {}

  current(accountId: string): UsageLimit | null {
    return this.limits.get(accountId) ?? null;
  }

  fromRateLimitEvent(accountId: string, info: SDKRateLimitInfo): void {
    if (info.rateLimitType !== 'five_hour') return;
    const previous = this.limits.get(accountId);
    const resetsAt =
      info.resetsAt === undefined
        ? (previous?.resetsAt ?? null)
        : info.resetsAt < UsageLimitService.secondsLimit
          ? info.resetsAt * UsageLimitService.msPerSecond
          : info.resetsAt;
    // The event's utilization unit is undocumented, so only the usage API sets it.
    this.apply(accountId, previous?.utilization ?? null, resetsAt);
  }

  async refresh(accountId: string, query: Query): Promise<void> {
    if (this.refreshing.has(accountId)) return;
    this.refreshing.add(accountId);
    try {
      const response = await query[UsageLimitService.usageMethod]({ skipBehaviors: true });
      const fiveHour = response.rate_limits?.five_hour;
      if (!response.rate_limits_available || !fiveHour) return;
      const parsed = fiveHour.resets_at === null ? Number.NaN : Date.parse(fiveHour.resets_at);
      this.apply(accountId, fiveHour.utilization, Number.isNaN(parsed) ? null : parsed);
    } catch (error) {
      this.log.error({ err: ErrorUtil.errorName(error) }, 'usage limit refresh failed');
    } finally {
      this.refreshing.delete(accountId);
    }
  }

  private apply(accountId: string, utilization: number | null, resetsAt: number | null): void {
    const previous = this.limits.get(accountId);
    this.limits.set(accountId, { utilization, resetsAt, updatedAt: Date.now() });
    if (previous?.utilization === utilization && previous.resetsAt === resetsAt) return;
    this.eventBusService.notifyUsageLimitChanged(accountId);
  }
}
