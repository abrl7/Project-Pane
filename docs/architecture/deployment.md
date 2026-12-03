# Deployment

Two views: where Phase 1 runs (cheap and simple), and the AWS target we migrate to on purpose
as a cloud-learning phase.

## Phase 1–2 — Managed platforms

```mermaid
flowchart LR
    browser["Browser / phone"]
    subgraph edge["Vercel (global edge + CDN)"]
        next["Next.js app<br/>static pages + serverless functions"]
    end
    subgraph ca["Canadian region"]
        pg[("Managed PostgreSQL<br/>(Neon / Supabase)")]
    end
    gh["GitHub<br/>repo + Actions CI"]
    mail["Email provider"]

    browser -- "HTTPS" --> next
    next -- "TLS, pooled connections" --> pg
    next -- "API" --> mail
    gh -- "push to main → deploy<br/>PR → preview deploy" --> edge
```

## Phase 4 — AWS target

```mermaid
flowchart TB
    browser["Browser / phone"]
    r53["Route 53<br/>DNS"]
    cf["CloudFront<br/>CDN + TLS"]
    waf["AWS WAF<br/>rate limits, common attack rules"]

    subgraph vpc["VPC — ca-central-1"]
        subgraph public["Public subnets"]
            alb["Application Load Balancer"]
        end
        subgraph private["Private subnets"]
            ecsweb["ECS Fargate<br/>web (Next.js)"]
            ecsworker["ECS Fargate<br/>worker"]
            ecsai["ECS Fargate<br/>AI service (FastAPI)"]
            rds[("RDS PostgreSQL<br/>Multi-AZ, encrypted")]
            redis[("ElastiCache Redis")]
        end
    end

    s3[("S3<br/>job photos, encrypted")]
    ses["SES<br/>email"]
    sm["Secrets Manager"]
    cw["CloudWatch<br/>logs, metrics, alarms"]

    browser --> r53 --> cf --> waf --> alb --> ecsweb
    ecsweb --> rds
    ecsweb --> redis
    ecsweb --> ecsai
    ecsworker --> redis
    ecsworker --> rds
    ecsworker --> ses
    ecsai --> rds
    ecsweb -. "presigned URLs" .-> s3
    ecsweb -. "read secrets" .-> sm
    ecsweb -. "logs" .-> cw
```

## How to read it

- Boxes inside **private subnets** have no public IP — only the load balancer can reach them.
- Dotted lines are supporting services, not the main request path.

## Design notes

- **Phase 1 optimises for speed and cost**: no servers to manage, preview deploy per PR.
- **The AWS design is a learning target**, built with infrastructure-as-code (Terraform or CDK)
  so the whole environment can be recreated from Git.
- **Defence in depth**: WAF → load balancer → private network → least-privilege IAM role per
  service → encrypted database. One layer failing doesn't expose everything.
- **Secrets** never live in code or `.env` files committed to Git; they come from the platform's
  secret store at runtime.
- Exercise: estimate the monthly cost of each design with the AWS Pricing Calculator and record
  it in an ADR. Cost is a design constraint, and it's an excellent report section.
