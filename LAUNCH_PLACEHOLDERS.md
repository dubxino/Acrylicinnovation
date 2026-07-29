# Launch placeholders and approvals

This is the authoritative pre-launch placeholder list. Every launch-critical
item must have an owner, approved value, approval date, and implementation
evidence before the website is made public.

Status values:

- `BLOCKED`: required information or external configuration is missing
- `DRAFT`: implementation exists but needs client or legal approval
- `OPTIONAL`: may remain absent if the client explicitly approves omission

## Hosting, domain, and operations

| Status | Item | Current state / required decision |
| --- | --- | --- |
| BLOCKED | Hosting provider | Choose Vercel or Appwrite Sites |
| BLOCKED | Source repository | Create/confirm repository, production branch, and deployment access |
| BLOCKED | Canonical hostname | Approve `www` or apex; code currently falls back to `https://www.acrylicinnovations.com` |
| BLOCKED | DNS ownership | Confirm administrator and maintenance window |
| BLOCKED | Shared rate limit | Choose and configure host/WAF protection for `/api/enquiries` |
| BLOCKED | Monitoring owner | Assign uptime, error-log, and incident-response ownership |
| BLOCKED | Lighthouse evidence | Run and record mobile/desktop production results after real imagery is available |
| OPTIONAL | Analytics | Confirm whether analytics is required and whether consent controls are needed |
| OPTIONAL | Cookie banner | Not required unless selected tracking or storage creates a consent requirement |

## Appwrite

| Status | Item | Current state / required decision |
| --- | --- | --- |
| BLOCKED | Production project | Confirm the supplied project is the intended production project |
| BLOCKED | Production Web platform | Add the approved live hostname |
| BLOCKED | Database and table | Create and verify `acrylic_innovations` / `enquiries` with the documented schema |
| BLOCKED | Website API key | Create least-privilege `rows.write` and `execution.write` key |
| BLOCKED | Email function | Deploy and activate `send-enquiry-email` |
| BLOCKED | Function dynamic key | Grant only `rows.read` and `rows.write` |
| BLOCKED | Function variables | Configure database/table IDs, Resend key, sender, and recipient |
| BLOCKED | Production salt | Generate and store a random `ENQUIRY_IP_HASH_SALT` of at least 32 characters |
| BLOCKED | Retention procedure | Approve how long enquiry rows and operational logs are retained |

## Email and DNS authentication

| Status | Item | Current state / required decision |
| --- | --- | --- |
| BLOCKED | Internal recipient | `info@acrylicinnovations.com` is an assumption and needs approval |
| BLOCKED | Sending domain | Add a client-owned domain or subdomain to Resend |
| BLOCKED | Sender address | `website@acrylicinnovations.com` is an assumption and needs approval |
| BLOCKED | SPF | Publish and verify the exact Resend-generated records |
| BLOCKED | DKIM | Publish and verify the exact Resend-generated record |
| BLOCKED | DMARC reporting address | Approve the mailbox that receives aggregate reports |
| BLOCKED | DMARC policy | Begin with monitoring and approve the path to quarantine/reject |
| BLOCKED | Delivery test | Verify SPF, DKIM, DMARC, internal notification, and customer confirmation |

## Brand and media

| Status | Item | Current state / required decision |
| --- | --- | --- |
| BLOCKED | Final logo | Text fallback is currently displayed |
| BLOCKED | Logo dimensions and alt text | Required with the final asset |
| BLOCKED | Favicon branding | Current generated icon must be approved or replaced |
| BLOCKED | Brand guidelines | Confirm accent color and typography preferences |
| BLOCKED | Hero imagery | Neutral visual placeholder is currently displayed |
| BLOCKED | Company/workshop imagery | Placeholder is currently displayed |
| BLOCKED | Service imagery | All seven service images are placeholders |
| BLOCKED | Project portfolio | Project images, categories, captions, alt text, and publication permission are missing |
| BLOCKED | Social preview | Current `og.png` must be approved against the final brand and content |

## Company and contact information

| Status | Item | Current state / required decision |
| --- | --- | --- |
| DRAFT | Legal name | Confirm `Acrylic Innovations Glass & Plastic Engraving LLC` |
| BLOCKED | General email | Confirm the published company email |
| BLOCKED | Phone number | Hidden/unavailable until confirmed |
| BLOCKED | WhatsApp number | Hidden/unavailable until confirmed |
| BLOCKED | Full address | Only Dubai, UAE is currently stated |
| BLOCKED | Map destination | Placeholder shown until the address is approved |
| BLOCKED | Operating hours | Placeholder shown |
| OPTIONAL | Social profiles | Instagram, LinkedIn, and Facebook remain absent until supplied |
| BLOCKED | Geographic coverage | UAE positioning is draft; exact service coverage needs approval |

## Content and claims

| Status | Item | Current state / required decision |
| --- | --- | --- |
| DRAFT | Company overview | Needs client approval |
| BLOCKED | Mission and vision | No invented statements have been published |
| BLOCKED | Founding details | No unverified history has been published |
| DRAFT | Seven service descriptions | Marked for client review |
| BLOCKED | Materials and processes | Confirm before adding specific claims |
| BLOCKED | Machinery and capacity | No claims published |
| BLOCKED | Certifications and standards | No claims published |
| BLOCKED | Warranty and turnaround | No promises published |
| BLOCKED | Industries and applications | Draft positioning requires confirmation |
| BLOCKED | Project claims | No named projects or client claims published |

## Privacy, legal, and consent

| Status | Item | Current state / required decision |
| --- | --- | --- |
| DRAFT | Privacy Policy | Requires business/legal approval |
| BLOCKED | Effective date | Missing |
| BLOCKED | Privacy contact | Confirm responsible mailbox or contact |
| BLOCKED | Enquiry retention period | Missing |
| BLOCKED | Log retention period | Missing |
| BLOCKED | Processor/subprocessor wording | Confirm Appwrite, Resend, and hosting disclosures |
| BLOCKED | Cross-border processing wording | Obtain appropriate legal review |
| BLOCKED | Consent wording | Confirm final wording with the approved policy |

## Final approval record

Before launch, attach or record:

- Client content approval
- Legal/privacy approval
- Brand and asset approval
- Hosting and canonical-domain approval
- Appwrite resource and permission review
- Resend/DNS authentication evidence
- Successful production smoke-test evidence
- Lighthouse and device-test results
- Named operational and rollback owners

No placeholder should be removed from this list merely because the site can
build. Remove or mark an item approved only when evidence exists.

