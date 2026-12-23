// Auto-generated tool list for group: billing
import type { Tool } from "@modelcontextprotocol/server";

export interface OpenApiTool extends Tool {
  method: string;
  path: string;
  security: unknown[];
  custom?: boolean;
  hidden?: boolean;
  internal?: boolean;
  replacedBy?: string;
  replacesHidden?: boolean;
  group?: string;
  everyServer?: boolean;
  topic?: string;
  handlerMethod?: string;
  templateFile?: string;
  templateFileTS?: string;
  bodyParameters?: string[];
}

const tools: OpenApiTool[] = [
  {
    "name": "changelog_list-entries",
    "title": "List changelog and roadmap entries (what's new, what's coming)",
    "annotations": {
      "title": "List changelog and roadmap entries (what's new, what's coming)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "topic": "common",
    "description": "What's new and what's coming at Hostinger: list entries of the public Hostinger changelog (release notes, product updates, recent changes, new features and improvements) and of the public roadmap (upcoming features not released yet). Released entries come newest first; upcoming items come soonest expected release first. Reads released changelog entries by default; pick upcoming for the roadmap or all for both. Filter by product or date. Each entry has its title, summary, product, URL, status (released or upcoming), and plan when the entry states one; released entries have their date, upcoming items their expected release date when set. Needs no API token.",
    "method": "",
    "path": "",
    "inputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string",
          "description": "Which entries to list: released (default) reads the changelog, for what's new; upcoming reads the roadmap's unreleased items, for what's coming; all reads both.",
          "enum": [
            "released",
            "upcoming",
            "all"
          ],
          "default": "released"
        },
        "product": {
          "type": "string",
          "description": "Only entries for this product, matched case-insensitively. Products include AI Builder, Web Hosting, VPS, Domains, Hostinger Mail, Reach, Ecommerce, WordPress, Hostinger Agent, AI Automation Apps, Web Pro, Billing, Growth and Payments."
        },
        "since": {
          "type": "string",
          "format": "date",
          "description": "Only released entries dated on or after this date, as YYYY-MM-DD. Upcoming items are not filtered by date."
        },
        "limit": {
          "type": "integer",
          "description": "Most entries to return",
          "minimum": 1,
          "maximum": 100,
          "default": 20
        }
      },
      "required": []
    },
    "security": [],
    "custom": true,
    "templateFile": "list-changelog-entries.template.js",
    "templateFileTS": "list-changelog-entries.template.ts",
    "handlerMethod": "handleChangelogListEntries",
    "everyServer": true
  },
  {
    "name": "billing_catalog_list",
    "title": "Get catalog item list",
    "annotations": {
      "title": "Get catalog item list",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve catalog items available for order.\n\nPrices in catalog items is displayed as cents (without floating point),\ne.g: float `17.99` is displayed as integer `1799`. Prices exclude VAT: an order's `total` adds it.\n`first_period_price` is the price of the first billing period, often discounted, and `price` is\nwhat each renewal costs.\n\nUse this endpoint to view available services and pricing before placing orders. Once the user has\nchosen a plan and period, order it with that price's `id` as `item_id` in the\n[orders endpoints](#tag/billing-orders).",
    "method": "GET",
    "path": "/api/billing/v1/catalog",
    "inputSchema": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "description": "Filter catalog items by category",
          "enum": [
            "DOMAIN",
            "VPS",
            "EMAIL",
            "HOSTING",
            "MANAGED_APPS"
          ]
        },
        "name": {
          "type": "string",
          "description": "Filter catalog items by name. Use `*` for wildcard search, e.g. `.COM*` to find .com domain"
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_orders_create-purchase-payment-link",
    "title": "Create purchase payment link",
    "annotations": {
      "title": "Create purchase payment link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Buy hosting, domains, email, VPS or any other Hostinger plan: create an unpaid order for one or more\ncatalog items and get a link where the user pays for it. Use it when the user wants to buy, order,\npurchase or check out.\n\nThis endpoint charges nothing. It creates a regular order awaiting payment and returns its\n`payment_url`, its price and its `order_id`. Prices are in cents, in `currency`: `total` is the price\nbefore credits, and `amount_due` is `total` minus applied credits, the amount the user pays.\nTell the user the `amount_due` (and the `total` when credits lower it) and give them the `payment_url`:\nthey open it, sign in to Hostinger if asked, and pay there. The order completes only after they pay.\nUnpaid orders are cancelled after 7 days.\n\nUse the [catalog endpoint](#tag/billing-catalog) to look up `item_id` values. Domain registration\nitems need the domain name in `metadata.domain`.\n\nAn order with nothing to pay, for example one a coupon or account credits fully cover, is rejected\nwith `422`: the user completes it in [hPanel](https://hpanel.hostinger.com/).\n\nAfter the user has paid:\n- For a domain, register it with `Complete domain setup`.\n- For a Managed apps plan (catalog category `MANAGED_APPS`), find the new virtual machine with\n  Managed apps `List virtual machines` (newest first, the first one in the `initial` state) and finish\n  with `Setup virtual machine`.\n- Other products appear in `Get subscription list` once paid.",
    "method": "POST",
    "path": "/api/billing/v1/orders/payment-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "items": {
          "type": "array",
          "description": "Catalog price items to purchase",
          "items": {
            "type": "object",
            "description": "items parameter",
            "properties": {
              "item_id": {
                "type": "string",
                "description": "Catalog price item ID"
              },
              "quantity": {
                "type": "integer",
                "description": "Quantity to purchase"
              },
              "metadata": {
                "type": "object",
                "description": "Item details the product needs to be ordered",
                "properties": {
                  "domain": {
                    "type": "string",
                    "description": "Domain name, required for domain registration items"
                  }
                }
              }
            },
            "required": [
              "item_id"
            ]
          }
        },
        "coupons": {
          "type": "array",
          "description": "Discount coupon codes",
          "items": {
            "type": "string",
            "description": "coupons parameter"
          }
        }
      },
      "required": [
        "items"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing",
    "bodyParameters": [
      "items",
      "coupons"
    ]
  },
  {
    "name": "billing_payment-methods_set-default",
    "title": "Set default payment method",
    "annotations": {
      "title": "Set default payment method",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Set the default payment method for your account.\n\nUse this endpoint to configure the primary payment method for future orders.",
    "method": "POST",
    "path": "/api/billing/v1/payment-methods/{paymentMethodId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "paymentMethodId": {
          "type": "integer",
          "description": "Payment method ID"
        }
      },
      "required": [
        "paymentMethodId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_payment-methods_delete",
    "title": "Delete payment method",
    "annotations": {
      "title": "Delete payment method",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Delete a payment method from your account.\n\nUse this endpoint to remove unused payment methods from user accounts.",
    "method": "DELETE",
    "path": "/api/billing/v1/payment-methods/{paymentMethodId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "paymentMethodId": {
          "type": "integer",
          "description": "Payment method ID"
        }
      },
      "required": [
        "paymentMethodId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_payment-methods_list",
    "title": "Get payment method list",
    "annotations": {
      "title": "Get payment method list",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve available payment methods that can be used for placing new orders.\n\nIf you want to add new payment method,\nplease use [hPanel](https://hpanel.hostinger.com/billing/payment-methods).\n\nUse this endpoint to view available payment options before creating orders.",
    "method": "GET",
    "path": "/api/billing/v1/payment-methods",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_promotions_claim",
    "title": "Claim promotion",
    "annotations": {
      "title": "Claim promotion",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Claims a promotion for the current account and creates a trial subscription.\nThis creates a real subscription; confirm with the user before calling.\n\nUse a `code` from the [claimable promotion list endpoint](#tag/billing-promotions).\nAn invalid, expired or fully redeemed code, or one this account has already claimed\nas many times as the promotion allows, is rejected with `422`.\n\nThe response is the new trial subscription; `trial_ends_at` is when the trial ends.\nIt then also appears in the [subscription list endpoint](#tag/billing-subscriptions).\n\nUse this endpoint to start a free trial from a promotion.",
    "method": "POST",
    "path": "/api/billing/v1/promotions/{promotionCode}/claim",
    "inputSchema": {
      "type": "object",
      "properties": {
        "promotionCode": {
          "type": "string",
          "description": "Promotion code, the `code` of a promotion from the claimable promotion list"
        }
      },
      "required": [
        "promotionCode"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_promotions_claimable",
    "title": "Get claimable promotion list",
    "annotations": {
      "title": "Get claimable promotion list",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Returns trial promotions the current account can claim right now.\nUse the `code` with the [claim promotion endpoint](#tag/billing-promotions).\n\nReturns at most 20 promotions, newest first. Each call checks a limited number of promotions,\nso the list can be incomplete, or empty while claimable promotions exist.\n\nUse this endpoint to find free trials available to your account.",
    "method": "GET",
    "path": "/api/billing/v1/promotions",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_subscriptions_list",
    "title": "Get subscription list",
    "annotations": {
      "title": "Get subscription list",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve a list of all subscriptions associated with your account.\n\nUse this endpoint to monitor active services and billing status.",
    "method": "GET",
    "path": "/api/billing/v1/subscriptions",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_subscriptions_disable-auto-renewal",
    "title": "Disable auto-renewal",
    "annotations": {
      "title": "Disable auto-renewal",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Disable auto-renewal for a subscription.\n\nUse this endpoint when disable auto-renewal for a subscription.",
    "method": "DELETE",
    "path": "/api/billing/v1/subscriptions/{subscriptionId}/auto-renewal/disable",
    "inputSchema": {
      "type": "object",
      "properties": {
        "subscriptionId": {
          "type": "string",
          "description": "Subscription ID"
        }
      },
      "required": [
        "subscriptionId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_subscriptions_enable-auto-renewal",
    "title": "Enable auto-renewal",
    "annotations": {
      "title": "Enable auto-renewal",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Enable auto-renewal for a subscription.\n\nUse this endpoint when enable auto-renewal for a subscription.",
    "method": "PATCH",
    "path": "/api/billing/v1/subscriptions/{subscriptionId}/auto-renewal/enable",
    "inputSchema": {
      "type": "object",
      "properties": {
        "subscriptionId": {
          "type": "string",
          "description": "Subscription ID"
        }
      },
      "required": [
        "subscriptionId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_subscriptions_create-renewal-payment-link",
    "title": "Create renewal payment link",
    "annotations": {
      "title": "Create renewal payment link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create an unpaid renewal order for one subscription and get a link where the user pays for it.\n\nThis endpoint charges nothing. It creates a regular order awaiting payment and returns its\n`payment_url`, its price and its `order_id`. Prices are in cents, in `currency`: `total` is the price\nbefore credits, and `amount_due` is `total` minus applied credits, the amount the user pays.\nTell the user the `amount_due` (and the `total` when credits lower it) and give them the `payment_url`:\nthey open it, sign in to Hostinger if asked, and pay there. The order completes only after they pay.\nUnpaid orders are cancelled after 7 days.\n\nUse the [subscriptions endpoint](#tag/billing-subscriptions) to find the `subscriptionId`. Coupons are\nnot accepted for renewals.\n\nAn order with nothing to pay, for example one account credits fully cover, is rejected with `422`:\nthe user completes it in [hPanel](https://hpanel.hostinger.com/).",
    "method": "POST",
    "path": "/api/billing/v1/subscriptions/{subscriptionId}/renew/payment-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "subscriptionId": {
          "type": "string",
          "description": "Subscription ID"
        }
      },
      "required": [
        "subscriptionId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing"
  },
  {
    "name": "billing_subscriptions_estimate-upgrade",
    "title": "Estimate subscription upgrade",
    "annotations": {
      "title": "Estimate subscription upgrade",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Estimate the price of upgrading a subscription to another plan.\n\nUse an `item_price_id` from the subscription's `upgrade_prices` in the\n[subscription list endpoint](#tag/billing-subscriptions). The estimate\nincludes discounts, the coupon and tax. The credit for the unused time of\nthe current plan is in `credits_applied` for most plans and in `discount`\nfor others; `amount_due` already accounts for it and is what an upgrade\nwith the same request costs.\n\nThe estimate uses the plan's standard upgrade price. Personal offers shown\nin hPanel do not apply to upgrades made through the API.\n\nA target plan outside `upgrade_prices`, a cancelled subscription, one with\nunpaid invoices, or an invalid coupon is rejected with `422`.\n\nUse this endpoint to show the customer the price before upgrading.",
    "method": "POST",
    "path": "/api/billing/v1/subscriptions/{subscriptionId}/upgrade/estimate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "subscriptionId": {
          "type": "string",
          "description": "Subscription ID"
        },
        "item_price_id": {
          "type": "string",
          "description": "Price item ID of the target plan, one of the subscription's `upgrade_prices`"
        },
        "quantity": {
          "type": "integer",
          "description": "Quantity of the target plan. Defaults to 1; it cannot be lower than the current quantity"
        },
        "coupons": {
          "type": "array",
          "description": "Discount coupon codes. At most one, and it must be valid for upgrades",
          "items": {
            "type": "string",
            "description": "coupons parameter"
          }
        }
      },
      "required": [
        "subscriptionId",
        "item_price_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing",
    "bodyParameters": [
      "item_price_id",
      "quantity",
      "coupons"
    ]
  },
  {
    "name": "billing_subscriptions_create-upgrade-payment-link",
    "title": "Create upgrade payment link",
    "annotations": {
      "title": "Create upgrade payment link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create an unpaid order that upgrades a subscription to another plan and get a link where the user\npays for it.\n\nThis endpoint charges nothing. It creates a regular order awaiting payment and returns its\n`payment_url`, its price and its `order_id`. Prices are in cents, in `currency`: `total` is the price\nbefore credits, and `amount_due` is `total` minus applied credits, the amount the user pays.\nTell the user the `amount_due` (and the `total` when credits lower it) and give them the `payment_url`:\nthey open it, sign in to Hostinger if asked, and pay there. The order completes only after they pay.\nUnpaid orders are cancelled after 7 days.\n\nUse an `item_price_id` from the subscription's `upgrade_prices` in the\n[subscription list endpoint](#tag/billing-subscriptions). The order uses the plan's standard upgrade\nprice; personal offers shown in hPanel do not apply.\n\nA target plan outside `upgrade_prices`, a cancelled subscription, one with unpaid invoices, or an\ninvalid coupon is rejected with `422`. So is an order with nothing to pay, for example one a coupon\nor account credits fully cover: the user completes it in [hPanel](https://hpanel.hostinger.com/).",
    "method": "POST",
    "path": "/api/billing/v1/subscriptions/{subscriptionId}/upgrade/payment-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "subscriptionId": {
          "type": "string",
          "description": "Subscription ID"
        },
        "item_price_id": {
          "type": "string",
          "description": "Price item ID of the target plan, one of the subscription's `upgrade_prices`"
        },
        "quantity": {
          "type": "integer",
          "description": "Quantity of the target plan. Defaults to 1; it cannot be lower than the current quantity"
        },
        "coupons": {
          "type": "array",
          "description": "Discount coupon codes. At most one, and it must be valid for upgrades",
          "items": {
            "type": "string",
            "description": "coupons parameter"
          }
        }
      },
      "required": [
        "subscriptionId",
        "item_price_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "billing",
    "bodyParameters": [
      "item_price_id",
      "quantity",
      "coupons"
    ]
  }
];
export default tools;
