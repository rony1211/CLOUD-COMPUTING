# Cloud Cost Estimate

AWS us-east-1, prices as of 2026-12-08. Monthly figures in USD.

## Inputs
- instance: t3.micro
- servers: 2
- hours: 730
- dbInstance: db.t3.micro
- databases: 1
- dbStorageGB: 20
- storageGB: 100
- egressGB: 200
- requests: 3000000
- durationMs: 200
- memoryMB: 512
- budget: 60
- freeTier: true

## Breakdown (on-demand)
| Item | Monthly cost |
|---|---|
| compute | $7.38 |
| database | $0.00 |
| storage | $2.19 |
| egress | $9.00 |
| **Total** | **$18.57** |

## Option comparison
| Option | Compute | Total per month | Total per year |
|---|---|---|---|
| On-demand servers | $7.38 | $18.57 | $222.84 |
| 1-year reserved servers | $9.49 | $20.68 | $248.16 |
| Serverless (Lambda) | $0.40 | $11.59 | $139.08 |

## Budget alerts and recommendations
- OK: on-demand estimate uses 31% of budget.
- Set AWS Budgets alerts at $30.00, $48.00 and $60.00.
- Lowest-cost option for these inputs: Serverless (Lambda) at $11.59 per month.
- Stay on-demand: a reservation would not save money at this usage.
- Data transfer is above the free 100 GB. Consider a CDN and compression.
