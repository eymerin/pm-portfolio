// Two of No Trouble's own workflows, copied as they are (no-trouble: src/data/workflows/email.json).

export type Level = "high" | "medium" | "low" | "eliminated";
export type Answer = { id: string; text: string; nextStepId: string; causeEffects?: { causeId: string; newLikelihood: Level }[] };
export type Step =
  | { id: string; type: "question"; question: string; answers: Answer[] }
  | { id: string; type: "checks"; title: string; items: { id: string; label: string; why: string }[]; nextStepId: string }
  | { id: string; type: "handoff"; title: string; description: string; targets: { symptomId: string; when: string }[]; fallbackStepId: string; fallbackLabel: string }
  | { id: string; type: "resolution"; title: string; summary: string }
  | { id: string; type: "escalate"; title: string; reason: string; requiredFields: { label: string }[] };
export type Workflow = { id: string; label: string; startStepId: string; causes: { id: string; label: string; initialLikelihood: Level }[]; steps: Record<string, Step> };

export const WORKFLOWS: Workflow[] = [
  {
    "id": "email-not-received",
    "label": "Emails not being received",
    "startStepId": "q-email-which-type",
    "causes": [
      {
        "id": "spam-filtered",
        "label": "Email filtered to spam or junk folder",
        "initialLikelihood": "high"
      },
      {
        "id": "not-sent",
        "label": "Email was never sent by the application",
        "initialLikelihood": "high"
      },
      {
        "id": "suppression",
        "label": "Email address is on a suppression or bounce list",
        "initialLikelihood": "medium"
      },
      {
        "id": "wrong-address",
        "label": "Email sent to wrong or outdated address",
        "initialLikelihood": "medium"
      },
      {
        "id": "provider-block",
        "label": "Recipient email provider blocking the sender",
        "initialLikelihood": "low"
      },
      {
        "id": "delivery-delay",
        "label": "Email queued but delivery is delayed",
        "initialLikelihood": "low"
      }
    ],
    "steps": {
      "q-email-which-type": {
        "id": "q-email-which-type",
        "type": "question",
        "question": "What type of email is not being received?",
        "answers": [
          {
            "id": "transactional",
            "text": "Transactional email — password reset, verification, notification",
            "nextStepId": "q-email-ever-received",
            "causeEffects": [
              {
                "causeId": "not-sent",
                "newLikelihood": "high"
              }
            ]
          },
          {
            "id": "invite",
            "text": "Invitation or onboarding email",
            "nextStepId": "q-email-ever-received",
            "causeEffects": [
              {
                "causeId": "spam-filtered",
                "newLikelihood": "high"
              },
              {
                "causeId": "wrong-address",
                "newLikelihood": "high"
              }
            ]
          },
          {
            "id": "all-emails",
            "text": "All emails from the application — nothing is arriving",
            "nextStepId": "q-email-other-users",
            "causeEffects": [
              {
                "causeId": "suppression",
                "newLikelihood": "high"
              },
              {
                "causeId": "provider-block",
                "newLikelihood": "medium"
              }
            ]
          }
        ]
      },
      "q-email-ever-received": {
        "id": "q-email-ever-received",
        "type": "question",
        "question": "Has this user ever received emails from the application before?",
        "answers": [
          {
            "id": "yes-before",
            "text": "Yes — received emails before, stopped recently",
            "nextStepId": "q-email-address-change",
            "causeEffects": [
              {
                "causeId": "suppression",
                "newLikelihood": "high"
              },
              {
                "causeId": "wrong-address",
                "newLikelihood": "low"
              }
            ]
          },
          {
            "id": "never",
            "text": "No — never received any emails from this application",
            "nextStepId": "checks-email-spam",
            "causeEffects": [
              {
                "causeId": "spam-filtered",
                "newLikelihood": "high"
              },
              {
                "causeId": "wrong-address",
                "newLikelihood": "high"
              },
              {
                "causeId": "suppression",
                "newLikelihood": "medium"
              }
            ]
          }
        ]
      },
      "q-email-address-change": {
        "id": "q-email-address-change",
        "type": "question",
        "question": "Did the user recently change their email address or did the application recently switch email providers?",
        "answers": [
          {
            "id": "address-changed",
            "text": "Yes — email address was recently updated",
            "nextStepId": "checks-email-address",
            "causeEffects": [
              {
                "causeId": "wrong-address",
                "newLikelihood": "high"
              },
              {
                "causeId": "suppression",
                "newLikelihood": "medium"
              }
            ]
          },
          {
            "id": "provider-changed",
            "text": "Application recently changed email sending provider or domain",
            "nextStepId": "checks-email-domain",
            "causeEffects": [
              {
                "causeId": "provider-block",
                "newLikelihood": "high"
              },
              {
                "causeId": "spam-filtered",
                "newLikelihood": "high"
              }
            ]
          },
          {
            "id": "no-change",
            "text": "No changes — stopped without explanation",
            "nextStepId": "checks-email-suppression",
            "causeEffects": [
              {
                "causeId": "suppression",
                "newLikelihood": "high"
              },
              {
                "causeId": "not-sent",
                "newLikelihood": "medium"
              }
            ]
          }
        ]
      },
      "q-email-other-users": {
        "id": "q-email-other-users",
        "type": "question",
        "question": "Are other users at the same company or email domain also not receiving emails?",
        "answers": [
          {
            "id": "yes-domain-wide",
            "text": "Yes — multiple users on the same domain are affected",
            "nextStepId": "checks-email-domain",
            "causeEffects": [
              {
                "causeId": "provider-block",
                "newLikelihood": "high"
              },
              {
                "causeId": "suppression",
                "newLikelihood": "eliminated"
              }
            ]
          },
          {
            "id": "no-just-this-user",
            "text": "No — only this specific user",
            "nextStepId": "checks-email-suppression",
            "causeEffects": [
              {
                "causeId": "suppression",
                "newLikelihood": "high"
              },
              {
                "causeId": "provider-block",
                "newLikelihood": "eliminated"
              }
            ]
          }
        ]
      },
      "checks-email-spam": {
        "id": "checks-email-spam",
        "type": "checks",
        "title": "Check spam and junk folders",
        "items": [
          {
            "id": "sp1",
            "label": "Ask the user to check their spam, junk, and promotions folders",
            "why": "First-time emails from a new sender are often caught by spam filters, especially invitations and account emails."
          },
          {
            "id": "sp2",
            "label": "Check the email sending logs to confirm the email was sent and what delivery status was returned",
            "why": "The sending log distinguishes between \"sent but filtered\" and \"never sent.\" A 250 OK delivery response from the recipient server means the email was delivered to their server, not filtered by your side."
          },
          {
            "id": "sp3",
            "label": "Confirm the email address on the account exactly matches what the user is checking — no typos",
            "why": "A single character difference (e.g., gmail.com vs gmai.com) sends email to a nonexistent or different inbox."
          }
        ],
        "nextStepId": "q-email-resolved"
      },
      "checks-email-suppression": {
        "id": "checks-email-suppression",
        "type": "checks",
        "title": "Check suppression and bounce lists",
        "items": [
          {
            "id": "sl1",
            "label": "Check whether the email address is on the sending platform's suppression list or bounce list",
            "why": "Email platforms automatically suppress addresses that have previously hard bounced, been marked as spam, or manually unsubscribed. Once suppressed, no emails are sent."
          },
          {
            "id": "sl2",
            "label": "Check the email delivery logs for this address — look for bounce codes (5xx) or spam complaints",
            "why": "A 550 bounce code often indicates a hard bounce that triggered automatic suppression. Knowing the bounce code helps diagnose whether it was a bad address or a provider block."
          },
          {
            "id": "sl3",
            "label": "If on a suppression list, remove the address and trigger a test send to confirm delivery",
            "why": "Removing from suppression and confirming a successful test send restores delivery and proves the issue was suppression, not a configuration problem."
          }
        ],
        "nextStepId": "q-email-resolved"
      },
      "checks-email-address": {
        "id": "checks-email-address",
        "type": "checks",
        "title": "Verify the email address on the account",
        "items": [
          {
            "id": "addr1",
            "label": "Confirm the email address stored on the account matches what the user expects to receive mail at",
            "why": "After an email change, emails still go to the old address until the change is confirmed, depending on how the application handles email updates."
          },
          {
            "id": "addr2",
            "label": "Check whether the new address triggered an address verification step that may not have been completed",
            "why": "Many applications require the user to verify a new email before it takes effect. Mail continues to the old address until verified."
          },
          {
            "id": "addr3",
            "label": "Check whether the new address exists on the suppression list from a previous bounce",
            "why": "If the new address had a prior hard bounce, it may already be suppressed before the user even switched to it."
          }
        ],
        "nextStepId": "q-email-resolved"
      },
      "checks-email-domain": {
        "id": "checks-email-domain",
        "type": "checks",
        "title": "Check domain and sender authentication",
        "items": [
          {
            "id": "dm1",
            "label": "Verify the sending domain has valid SPF, DKIM, and DMARC records configured",
            "why": "Missing or misconfigured SPF/DKIM/DMARC causes receiving mail servers to reject or spam-filter email, especially after a domain or provider change."
          },
          {
            "id": "dm2",
            "label": "Check whether the new sending domain or IP is on any major email reputation blocklists (e.g., MXToolbox Blacklist Check)",
            "why": "A new sending IP may have a poor reputation or be on a blocklist, causing widespread delivery failures to corporate mail servers."
          },
          {
            "id": "dm3",
            "label": "Contact the recipient domain's IT team if a corporate domain is blocking all email — they may need to allowlist the sending IP or domain",
            "why": "Corporate email servers with strict policies may block new senders by default. An allowlist entry resolves domain-wide delivery failures."
          }
        ],
        "nextStepId": "q-email-resolved"
      },
      "q-email-resolved": {
        "id": "q-email-resolved",
        "type": "question",
        "question": "After the checks, is email delivery working?",
        "answers": [
          {
            "id": "yes",
            "text": "Yes — emails are now being received",
            "nextStepId": "resolution-email-fixed"
          },
          {
            "id": "in-spam",
            "text": "Found them in spam or junk — need to stop that happening",
            "nextStepId": "handoff-email-spam"
          },
          {
            "id": "no",
            "text": "No — still not receiving email",
            "nextStepId": "escalate-email"
          }
        ]
      },
      "handoff-email-spam": {
        "id": "handoff-email-spam",
        "type": "handoff",
        "title": "Fix the spam filtering",
        "description": "The emails are being delivered, so this is now a deliverability problem.",
        "targets": [
          {
            "symptomId": "email-spam",
            "when": "Emails arrive, but land in spam or junk"
          }
        ],
        "fallbackStepId": "resolution-email-fixed",
        "fallbackLabel": "The user is fine checking spam — close as resolved"
      },
      "resolution-email-fixed": {
        "id": "resolution-email-fixed",
        "type": "resolution",
        "title": "Email delivery restored",
        "summary": "The email delivery issue has been identified and resolved."
      },
      "escalate-email": {
        "id": "escalate-email",
        "type": "escalate",
        "title": "Escalate email delivery failure",
        "reason": "Standard delivery checks have not restored email receipt. Sending platform logs and suppression history need investigation.",
        "requiredFields": [
          {
            "label": "Recipient email address"
          },
          {
            "label": "Type of email not received"
          },
          {
            "label": "Sending platform delivery log entry"
          },
          {
            "label": "Was address checked on suppression list?"
          },
          {
            "label": "Did user check spam and junk folders?"
          },
          {
            "label": "Are other users on the same domain affected?"
          }
        ]
      }
    }
  },
  {
    "id": "email-spam",
    "label": "Emails going to spam",
    "startStepId": "q-spam-scope",
    "causes": [
      {
        "id": "auth-missing",
        "label": "SPF, DKIM, or DMARC not configured or failing",
        "initialLikelihood": "high"
      },
      {
        "id": "poor-reputation",
        "label": "Sending IP or domain has poor reputation",
        "initialLikelihood": "high"
      },
      {
        "id": "content-trigger",
        "label": "Email content triggering spam filters",
        "initialLikelihood": "medium"
      },
      {
        "id": "user-marked-spam",
        "label": "Recipient previously marked similar email as spam",
        "initialLikelihood": "medium"
      },
      {
        "id": "new-domain",
        "label": "New sending domain without established reputation",
        "initialLikelihood": "low"
      }
    ],
    "steps": {
      "q-spam-scope": {
        "id": "q-spam-scope",
        "type": "question",
        "question": "How widespread is the spam filtering issue?",
        "answers": [
          {
            "id": "single-user",
            "text": "One specific user or domain",
            "nextStepId": "checks-spam-user",
            "causeEffects": [
              {
                "causeId": "user-marked-spam",
                "newLikelihood": "high"
              },
              {
                "causeId": "auth-missing",
                "newLikelihood": "low"
              }
            ]
          },
          {
            "id": "broad",
            "text": "Many users or multiple domains affected",
            "nextStepId": "checks-spam-auth",
            "causeEffects": [
              {
                "causeId": "auth-missing",
                "newLikelihood": "high"
              },
              {
                "causeId": "poor-reputation",
                "newLikelihood": "high"
              },
              {
                "causeId": "user-marked-spam",
                "newLikelihood": "eliminated"
              }
            ]
          }
        ]
      },
      "checks-spam-user": {
        "id": "checks-spam-user",
        "type": "checks",
        "title": "Investigate user-specific spam filtering",
        "items": [
          {
            "id": "u1",
            "label": "Ask the user to check whether they or a colleague previously marked an email from this sender as spam",
            "why": "Marking an email as spam trains the mail client to route future emails from that sender to junk. The user must un-mark and add the sender to contacts."
          },
          {
            "id": "u2",
            "label": "Ask the user to add the sending address or domain to their safe senders or contacts list",
            "why": "Adding the sender as a contact signals trust to most mail clients and prevents future spam filtering of that address."
          },
          {
            "id": "u3",
            "label": "Check if corporate email policy is filtering based on sender domain — ask their IT admin if needed",
            "why": "Corporate Exchange or Google Workspace policies can route specific senders to junk regardless of spam score."
          }
        ],
        "nextStepId": "q-spam-resolved"
      },
      "checks-spam-auth": {
        "id": "checks-spam-auth",
        "type": "checks",
        "title": "Verify sending domain authentication",
        "items": [
          {
            "id": "auth1",
            "label": "Check SPF record: verify the sending IP is included in the domain's SPF record",
            "why": "An SPF failure causes many mail servers to flag or reject the email. SPF authorizes which IPs can send on behalf of your domain."
          },
          {
            "id": "auth2",
            "label": "Check DKIM: confirm the sending platform is signing outgoing email and the public key is published in DNS",
            "why": "DKIM provides cryptographic proof that the email was sent by an authorized sender and has not been modified in transit. Missing DKIM is a major spam signal."
          },
          {
            "id": "auth3",
            "label": "Check DMARC: verify the domain has a DMARC policy and that SPF and DKIM are aligned",
            "why": "DMARC ties SPF and DKIM together. Without DMARC, spoofed emails from your domain can harm its reputation, causing legitimate email to be flagged."
          },
          {
            "id": "auth4",
            "label": "Run the sending domain and IP through MXToolbox or similar to check for blocklist entries",
            "why": "A single blocklist entry can cause widespread spam filtering across many mail providers."
          }
        ],
        "nextStepId": "q-spam-resolved"
      },
      "q-spam-resolved": {
        "id": "q-spam-resolved",
        "type": "question",
        "question": "After the checks, are emails now landing in the inbox?",
        "answers": [
          {
            "id": "yes",
            "text": "Yes — emails are now in the inbox",
            "nextStepId": "resolution-spam-fixed"
          },
          {
            "id": "no",
            "text": "No — still going to spam",
            "nextStepId": "escalate-spam"
          }
        ]
      },
      "resolution-spam-fixed": {
        "id": "resolution-spam-fixed",
        "type": "resolution",
        "title": "Spam filtering issue resolved",
        "summary": "The email is now landing in the inbox."
      },
      "escalate-spam": {
        "id": "escalate-spam",
        "type": "escalate",
        "title": "Escalate spam deliverability issue",
        "reason": "Domain authentication and reputation checks have not resolved the spam filtering. Email infrastructure review is needed.",
        "requiredFields": [
          {
            "label": "Sending domain"
          },
          {
            "label": "Affected recipients (one user, one domain, all users)"
          },
          {
            "label": "SPF check result"
          },
          {
            "label": "DKIM check result"
          },
          {
            "label": "Blocklist check result"
          },
          {
            "label": "Email headers from a spam-filtered message"
          }
        ]
      }
    }
  }
];
