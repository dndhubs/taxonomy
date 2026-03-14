/**
 * Union type representing RewardTaxonomy in the DOMSpec ecosystem.
 * Defines standardized reward types for loyalty, incentive, and engagement programs across DNDHUBS platforms like Trakfox, DataOrb, DnDHubs, HealthOrb, and GEOCoLab. Aligns with e-commerce standards (e.g., PCI DSS for financial rewards), digital marketing frameworks, and gamification principles to ensure consistent reward handling in APIs, workflows, and storage. Supports validation utilities in @domspecs/core for reward type validation (e.g., Trakfox loyalty programs, HealthOrb patient incentives by August 11, 2025).
 *
 */
export type RewardTaxonomy = CoreRewardTaxonomy | CustomReward;
export type CustomReward = string & { __reward?: 'CustomReward' };
export type CoreRewardTaxonomy = 'cash' | 'cashback' | 'cryptocurrency' | 'loan' | 'commission' | 'boosterpoints' | 'reputationpoints' | 'visibilitypoints' | 'publishingpoints' | 'recommendationpoints' | 'discount' | 'coupon' | 'gift' | 'certificate' | 'airtime' | 'internetaccessdata' | 'ticket' | 'badges' | 'privileges' | 'payout' | 'salary' | 'pension';