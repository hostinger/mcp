// Auto-generated tool list for group: ecommerce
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
    "name": "ecommerce_discounts_list",
    "title": "List discounts",
    "annotations": {
      "title": "List discounts",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a store's discounts. Filter by free text over code and name, or by disabled state.\nAmounts for fixed discounts are integers in the smallest currency unit; percentage\ndiscounts carry a whole-number value between 1 and 100.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/discounts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list discounts for."
        },
        "q": {
          "type": "string",
          "description": "Free-text search over discount code and name."
        },
        "is_disabled": {
          "type": "string",
          "description": "Filter by disabled state.",
          "enum": [
            "true",
            "false"
          ]
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_discounts_create",
    "title": "Create a discount",
    "annotations": {
      "title": "Create a discount",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a discount for a store. Fixed discounts take an amount in the smallest currency\nunit (e.g. $10 is 1000); percentage discounts take a whole-number value between 1 and 100.\nFree-shipping discounts ignore value. Returns the created discount.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/discounts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the discount for."
        },
        "code": {
          "type": "string",
          "description": "The discount code customers enter at checkout.",
          "minLength": 1,
          "maxLength": 255
        },
        "name": {
          "type": "string",
          "description": "A human-friendly discount name.",
          "minLength": 1,
          "maxLength": 255
        },
        "type": {
          "type": "string",
          "description": "The discount type.",
          "enum": [
            "percentage",
            "fixed",
            "free_shipping"
          ]
        },
        "value": {
          "type": "integer",
          "description": "For percentage discounts a whole number 1-100; for fixed discounts an amount in the smallest currency unit (e.g. $10 is 1000). Ignored for free_shipping.",
          "minimum": 0
        },
        "allocation": {
          "type": "string",
          "description": "Whether the discount applies to the cart total or to each eligible item.",
          "enum": [
            "total",
            "item"
          ]
        },
        "starts_at": {
          "type": "string",
          "description": "When the discount becomes active. A bare date (2026-11-27) anchors to time_zone. Defaults to now when omitted.",
          "format": "date-time"
        },
        "ends_at": {
          "type": "string",
          "description": "When the discount expires. A bare date runs to the end of that day in time_zone. Never expires when omitted.",
          "format": "date-time"
        },
        "usage_limit": {
          "type": "integer",
          "description": "Maximum number of times the discount can be redeemed.",
          "minimum": 1
        },
        "min_cart_value": {
          "type": "integer",
          "description": "Minimum cart value in the smallest currency unit required for the discount to apply.",
          "minimum": 1
        },
        "time_zone": {
          "type": "string",
          "description": "IANA time zone used to interpret starts_at and ends_at."
        }
      },
      "required": [
        "store_id",
        "code",
        "type",
        "value"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "code",
      "name",
      "type",
      "value",
      "allocation",
      "starts_at",
      "ends_at",
      "usage_limit",
      "min_cart_value",
      "time_zone"
    ]
  },
  {
    "name": "ecommerce_orders_email-invoice-archive",
    "title": "Email invoice archive",
    "annotations": {
      "title": "Email invoice archive",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Email the store owner a link to a ZIP of the invoices the store issued from `from` to `to`\n(inclusive days): the stored PDFs, cancellation documents included, and a CSV register with each\ninvoice's buyer and net, tax and gross per tax rate. Returns at once; the emailed link works for 48\nhours. It does not return the archive or the link and emails no one but the owner. A range spans at\nmost 366 days and 10000 invoices. 400 codes: invoice_archive_range_too_long,\ninvoice_archive_no_documents, invoice_archive_too_many_documents. 409 invoice_archive_no_owner_email.\nErrors return the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/invoices/exports",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "from": {
          "type": "string",
          "description": "First day of the range, YYYY-MM-DD, inclusive. The range spans at most 366 days."
        },
        "to": {
          "type": "string",
          "description": "Last day of the range, YYYY-MM-DD, inclusive."
        },
        "time_zone": {
          "type": "string",
          "description": "IANA time zone the days are counted in. Defaults to the store's time zone, then UTC."
        }
      },
      "required": [
        "store_id",
        "from",
        "to"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "from",
      "to",
      "time_zone"
    ]
  },
  {
    "name": "ecommerce_miscellaneous_custom-storefront-setup-instructions",
    "title": "Get custom storefront setup instructions",
    "annotations": {
      "title": "Get custom storefront setup instructions",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve step-by-step setup instructions, formatted as Markdown, for connecting a custom sales\nchannel to your store and keeping your catalog, orders, shipping and payments in sync through\nthe Ecommerce API.",
    "method": "GET",
    "path": "/api/ecommerce/v1/miscellaneous/custom-storefront-instructions",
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
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_cancel",
    "title": "Cancel an order",
    "annotations": {
      "title": "Cancel an order",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Cancel the order and optionally email the customer. Returns the updated order summary.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/cancel",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to cancel."
        },
        "notify_customer": {
          "type": "boolean",
          "description": "Whether to email the customer about the cancellation. Defaults to true."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "notify_customer"
    ]
  },
  {
    "name": "ecommerce_orders_create-downloads-link",
    "title": "Create order downloads link",
    "annotations": {
      "title": "Create order downloads link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Return a link to the buyer's download page for one order with digital products, to see what the\nbuyer sees or to paste into a reply to them. Sends nothing. The page shows the order's real state:\nits files when paid, otherwise that it is not paid, refunded or canceled. Each file's download\nperiod counts from when this link is created. The link works for one year and anyone with it can\ndownload the files. 409 order_digital_items_missing: the order has no digital products. Errors\nreturn the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/downloads-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "order_id": {
          "type": "string",
          "description": "Order ID from the orders list."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_fulfil",
    "title": "Fulfil an order",
    "annotations": {
      "title": "Fulfil an order",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a fulfilment for the order and attach tracking in one call. Omit items to fulfil\nevery remaining unfulfilled item. Returns the updated order summary.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/fulfill",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to fulfil."
        },
        "items": {
          "type": "array",
          "description": "Line items to fulfil. Omit to fulfil every remaining unfulfilled item.",
          "items": {
            "type": "object",
            "description": "items parameter",
            "properties": {
              "line_item_id": {
                "type": "string",
                "description": "The line item to fulfil, from the order detail items[].id."
              },
              "quantity": {
                "type": "integer",
                "description": "Quantity of the line item to fulfil.",
                "minimum": 1
              }
            },
            "required": [
              "line_item_id",
              "quantity"
            ]
          }
        },
        "tracking_number": {
          "type": "string",
          "description": "Carrier tracking number for the shipment.",
          "maxLength": 255
        },
        "tracking_url": {
          "type": "string",
          "description": "Public tracking URL for the shipment. Requires tracking_number.",
          "maxLength": 2048
        },
        "notify_customer": {
          "type": "boolean",
          "description": "Whether to email the customer about the fulfilment. Defaults to true."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "items",
      "tracking_number",
      "tracking_url",
      "notify_customer"
    ]
  },
  {
    "name": "ecommerce_orders_list-invoices",
    "title": "List order invoices",
    "annotations": {
      "title": "List order invoices",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List the invoices issued for an order, oldest first, with each one's number, type, issue date and\ncancellation date. An empty list means the order has no invoice yet. Returns no PDF and issues,\ncancels or sends nothing.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/invoices",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "order_id": {
          "type": "string",
          "description": "Order ID from the orders list."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_list-store",
    "title": "List store orders",
    "annotations": {
      "title": "List store orders",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a store's orders newest first as summaries. Filter by status, payment or fulfilment\nstatus, customer email, order number or a free-text query. Amounts are in the smallest\ncurrency unit. Retrieve a single order for its line items, addresses and fulfilments.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list orders for."
        },
        "status": {
          "type": "array",
          "description": "Order statuses to include.",
          "items": {
            "type": "string",
            "description": "status parameter",
            "enum": [
              "pending",
              "completed",
              "archived",
              "canceled",
              "requires_action"
            ]
          }
        },
        "payment_status": {
          "type": "array",
          "description": "Payment statuses to include. A paid order is \"captured\".",
          "items": {
            "type": "string",
            "description": "payment_status parameter",
            "enum": [
              "not_paid",
              "awaiting",
              "captured",
              "partially_refunded",
              "refunded",
              "canceled",
              "requires_action",
              "not_required"
            ]
          }
        },
        "fulfillment_status": {
          "type": "array",
          "description": "Fulfilment statuses to include.",
          "items": {
            "type": "string",
            "description": "fulfillment_status parameter",
            "enum": [
              "not_fulfilled",
              "partially_fulfilled",
              "fulfilled",
              "partially_shipped",
              "shipped",
              "partially_returned",
              "returned",
              "canceled",
              "requires_action"
            ]
          }
        },
        "email": {
          "type": "string",
          "description": "Customer email, matched exactly."
        },
        "display_id": {
          "type": "string",
          "description": "The order number the merchant and customer see."
        },
        "q": {
          "type": "string",
          "description": "Free-text search over customer name, email, order number and line items."
        },
        "created_at_from": {
          "type": "string",
          "description": "Earliest creation time to include, inclusive. Accepts a date or ISO date-time (UTC)."
        },
        "created_at_to": {
          "type": "string",
          "description": "Latest creation time to include, inclusive. A bare date covers that whole day."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_resend-digital-products-email",
    "title": "Resend order digital products email",
    "annotations": {
      "title": "Resend order digital products email",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Email the customer of one paid order the download links of its digital products again, with fresh\nlinks, to the address on the order and in the language they checked out in. Sends only the digital\nproducts email, never the order confirmation, and cannot send to another address. An email cannot be\nunsent. 409 codes: order_email_missing, order_digital_items_missing, order_not_paid (unpaid,\nrefunded or canceled). 429 order_digital_email_resend_rate_limited: at most 5 resends per order in\n10 minutes; wait instead of retrying. Returns the address the email was sent to. Errors return the\nupstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/digital-email/resend",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "order_id": {
          "type": "string",
          "description": "Order ID from the orders list."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_retrieve",
    "title": "Retrieve an order",
    "annotations": {
      "title": "Retrieve an order",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve one order in full: line items (each with the id the fulfil endpoint needs),\naddresses, the totals breakdown and fulfilments with tracking. Amounts are in the\nsmallest currency unit.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to retrieve."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_update-tracking",
    "title": "Update order tracking",
    "annotations": {
      "title": "Update order tracking",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Replace the tracking numbers and URLs of one fulfilment of an order. Use it to add or correct\ntracking after fulfilment instead of cancelling and fulfilling again, which emails the customer a\nsecond shipping confirmation. `tracking` is the complete list: numbers left out are removed. The\ncustomer is emailed the new tracking unless `notify_customer` is false. Omit `fulfillment_id` unless\nthe order has several fulfilments that are not canceled (otherwise 409); take the ID from the order\ndetail `fulfillments`. Tracking that TikTok Shop, Shiprocket, Printful or a bought shipping label\nsupplies cannot be edited (409). Returns the updated order detail. Errors return the upstream code\nin `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "PUT",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/tracking",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "order_id": {
          "type": "string",
          "description": "Order ID from the orders list."
        },
        "tracking": {
          "type": "array",
          "description": "The fulfilment's complete tracking list. It replaces the current one.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "object",
            "description": "tracking parameter",
            "properties": {
              "tracking_number": {
                "type": "string",
                "description": "Carrier tracking number.",
                "minLength": 1,
                "maxLength": 255
              },
              "url": {
                "type": "string",
                "description": "Public tracking URL starting with http:// or https://. Omit it or send null when the carrier has none.",
                "maxLength": 2048
              }
            },
            "required": [
              "tracking_number"
            ]
          }
        },
        "fulfillment_id": {
          "type": "string",
          "description": "The fulfilment to update, from the order detail `fulfillments[].id`. Omit when the order has exactly one fulfilment that is not canceled."
        },
        "notify_customer": {
          "type": "boolean",
          "description": "Whether to email the customer about the tracking change. Defaults to true."
        }
      },
      "required": [
        "store_id",
        "order_id",
        "tracking"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "tracking",
      "fulfillment_id",
      "notify_customer"
    ]
  },
  {
    "name": "ecommerce_payments_disable-test-method",
    "title": "Disable test payment method",
    "annotations": {
      "title": "Disable test payment method",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Disable the test payment method so shoppers can no longer place orders without paying. The owner\ncan enable it again in the store admin. 404 when the store has no test payment method.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-methods/test",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_payments_enable-manual-method",
    "title": "Enable manual payment method",
    "annotations": {
      "title": "Enable manual payment method",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Enable a manual payment method so the store can accept orders without an online payment provider.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-methods/manual",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to enable manual payment for."
        },
        "title": {
          "type": "string",
          "description": "Optional display name shown to customers at checkout.",
          "maxLength": 255
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "title"
    ]
  },
  {
    "name": "ecommerce_payments_create-provider-connect-link",
    "title": "Create a payment provider connect link",
    "annotations": {
      "title": "Create a payment provider connect link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create an onboarding link for connecting a payment gateway to the store. Returns the gateway\nonboarding URL for the merchant to open and a deep-link into the store admin.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-providers/{provider_id}/connect-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to connect the payment provider to."
        },
        "provider_id": {
          "type": "string",
          "description": "The ID of the payment gateway to connect, e.g. stripe."
        }
      },
      "required": [
        "store_id",
        "provider_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_payments_list-store-providers",
    "title": "List store payment providers",
    "annotations": {
      "title": "List store payment providers",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a store's payment providers, split into providers already connected to the store and\ngateways available to install. Never exposes gateway credentials, secrets, or configuration.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-providers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list payment providers for."
        },
        "include_currency_unsupported": {
          "type": "boolean",
          "description": "Include gateways that do not support the store currency in the available list."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_integrations_printful-connection",
    "title": "Get Printful connection",
    "annotations": {
      "title": "Get Printful connection",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Report whether the store is connected to Printful (print on demand) and the product sync status of\neach connection. Printful cannot be connected through the API: when `connected` is false, or a\nconnection has `requires_reauth` true, send the owner `admin_url` to connect or reconnect it in the\nstore admin, then call this again to confirm. Call it after starting a Printful product sync to see\nwhen the sync finished.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/integrations/printful/connection",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_integrations_list-printful-product-suggestions",
    "title": "List Printful product suggestions",
    "annotations": {
      "title": "List Printful product suggestions",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List up to three of Printful's bestselling catalog products, one per category, with their image,\ncolors and sizes. The list is empty when the store has not connected Printful or Printful cannot be\nreached. Products cannot be designed or added through the API: the owner designs them in Printful,\nthen a Printful product sync brings them into the store.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/integrations/printful/product-suggestions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_integrations_sync-products-from-printful",
    "title": "Sync products from Printful",
    "annotations": {
      "title": "Sync products from Printful",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Start a background sync of the products Printful still lists for the store. New products are added\nas active until the store reaches its plan's product limit (the rest are skipped), and are skipped\naltogether when the plan does not allow print-on-demand products. Changed products are updated, and\nvariants removed from a listed product are deleted (the product too once no variants are left). It\nreturns at once; get the Printful connection to see when it finished. 400 `printful_not_connected`:\nPrintful is not connected. 400 `printful_reauth_required`: Printful rejected the connection; send\nthe owner `admin_url` from the Printful connection to reconnect it. 409 `printful_sync_in_progress`:\na sync is already running. Errors return the upstream code in `message`, as `[Ecommerce:<code>]\n<reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/integrations/printful/sync",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_change-type",
    "title": "Change product type",
    "annotations": {
      "title": "Change product type",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Change existing products between physical, service and digital, keeping their ID, name, description,\nmedia, prices and links. Changes all listed products or none: if any is blocked (more than one\nvariant to digital, a free price to physical or service) nothing changes and 400\nproduct_type_change_blocked is returned; preview the change first to see the reasons per product.\nProducts leave sales channels that do not sell the new type, and a product turning digital without a\nfile becomes Inactive. Booking, subscription, print on demand, gift card and donation products are\nnot supported. 402 product_type_not_allowed: the store's plan does not allow the type. 409\nproduct_type_change_conflict: a product changed type at the same time; retry. Errors return the\nupstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/change-type",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "product_ids": {
          "type": "array",
          "description": "The products to change, up to 10000.",
          "minItems": 1,
          "maxItems": 10000,
          "items": {
            "type": "string",
            "description": "product_ids parameter"
          }
        },
        "type": {
          "type": "string",
          "description": "The type to change the products to.",
          "enum": [
            "physical",
            "service",
            "digital"
          ]
        }
      },
      "required": [
        "store_id",
        "product_ids",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "product_ids",
      "type"
    ]
  },
  {
    "name": "ecommerce_products_create-image-upload-url",
    "title": "Create a product image upload URL",
    "annotations": {
      "title": "Create a product image upload URL",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Returns a signed URL to upload a product image to (multipart/form-data POST). Then call the\nattach-image endpoint with the returned object_name to scan and attach it to the product.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images/upload-url",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store the product belongs to."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product the image will be attached to."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_delete",
    "title": "Delete a product",
    "annotations": {
      "title": "Delete a product",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Delete a product and its variants from the store. A subscription product with active\nsubscribers is archived instead of deleted so its data stays available.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to delete."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_update",
    "title": "Update a product",
    "annotations": {
      "title": "Update a product",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Update a product's name, description, status, SEO settings or collections. Set status to\npublished to make it buyable, draft to hide it, or archived to retire it. SEO settings (title,\ndescription, slug) left out keep their values. collection_changes adds or removes collections\nwithout touching the others. Variants, prices and inventory are managed through the variant\nendpoints, not here. Returns the updated product summary.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to update."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "status": {
          "type": "string",
          "description": "Set \"published\" to make the product buyable, \"draft\" to hide it, or \"archived\" to retire it.",
          "enum": [
            "draft",
            "published",
            "archived"
          ]
        },
        "seo_settings": {
          "type": "object",
          "description": "Search-engine settings to change. Send at least one field; omitted fields keep their current values.",
          "minProperties": 1,
          "properties": {
            "title": {
              "type": "string",
              "description": "Search-engine title for the product page.",
              "minLength": 1,
              "maxLength": 255
            },
            "description": {
              "type": "string",
              "description": "Search-engine description for the product page.",
              "maxLength": 1000
            },
            "slug": {
              "type": "string",
              "description": "URL slug of the product page. Lowercase letters, digits and dashes.",
              "pattern": "^[a-z0-9-]+$",
              "minLength": 1,
              "maxLength": 150
            }
          }
        },
        "collection_changes": {
          "type": "object",
          "description": "Adds the product to or removes it from collections without touching its other collections. Send at least one collection in add or remove.",
          "minProperties": 1,
          "properties": {
            "add": {
              "type": "array",
              "description": "Collections to add the product to. Every id must exist in the store.",
              "maxItems": 100,
              "items": {
                "type": "object",
                "description": "add parameter",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "The collection id."
                  }
                },
                "required": [
                  "id"
                ]
              }
            },
            "remove": {
              "type": "array",
              "description": "Collections to take the product out of. Ids the product is not in are ignored.",
              "maxItems": 100,
              "items": {
                "type": "object",
                "description": "remove parameter",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "The collection id."
                  }
                },
                "required": [
                  "id"
                ]
              }
            }
          }
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "description",
      "status",
      "seo_settings",
      "collection_changes"
    ]
  },
  {
    "name": "ecommerce_products_create-digital",
    "title": "Create digital product",
    "annotations": {
      "title": "Create digital product",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a published digital product with a single variant and an optional external download link.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/digital",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the product in."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "price": {
          "type": "integer",
          "description": "Price in the smallest currency unit (e.g. cents). Must be positive.",
          "minimum": 1
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "currency": {
          "type": "string",
          "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
          "minLength": 3,
          "maxLength": 3
        },
        "download_url": {
          "type": "string",
          "description": "Optional external download link delivered to the customer after purchase.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "name",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "price",
      "description",
      "currency",
      "download_url"
    ]
  },
  {
    "name": "ecommerce_products_create-export-link",
    "title": "Create product export link",
    "annotations": {
      "title": "Create product export link",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a download link for a CSV of every product in the store, in any status or type, with one row\nper variant, for a backup, a spreadsheet copy or moving the catalogue elsewhere. The export always\ncovers the whole store and cannot be filtered; editing the file changes nothing in the store. The\nlink works for 15 minutes and at most 3 downloads. 429 product_export_cooldown: an export link was\ncreated moments ago or an export is downloading; try again later instead of retrying in a loop.\nErrors return the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/export-url",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_list",
    "title": "List products",
    "annotations": {
      "title": "List products",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a store's products newest first as lean summaries (name, status, thumbnail, variant\ncount and price range). Prices are integers in the smallest currency unit and live on\nvariants. Filter by status, free text or a set of product ids. Use include=variants to\nembed each product's variants with prices and inventory, and include=media to embed its media.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/products",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list products for."
        },
        "product_ids": {
          "type": "array",
          "description": "Restrict to these product ids. Doubles as a single-product lookup. Up to 200 ids.",
          "items": {
            "type": "string",
            "description": "product_ids parameter"
          }
        },
        "status": {
          "type": "array",
          "description": "Product statuses to include.",
          "items": {
            "type": "string",
            "description": "status parameter",
            "enum": [
              "draft",
              "proposed",
              "published",
              "rejected",
              "archived"
            ]
          }
        },
        "q": {
          "type": "string",
          "description": "Free-text search over product title and SKU."
        },
        "include": {
          "type": "array",
          "description": "Opt-in heavy data: \"variants\" embeds each product's variants; \"media\" embeds its media.",
          "items": {
            "type": "string",
            "description": "include parameter",
            "enum": [
              "variants",
              "media"
            ]
          }
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_create-physical",
    "title": "Create physical product",
    "annotations": {
      "title": "Create physical product",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a published physical product with a single variant priced in the store currency.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/physical",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the product in."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "price": {
          "type": "integer",
          "description": "Price in the smallest currency unit (e.g. cents). Must be positive.",
          "minimum": 1
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "currency": {
          "type": "string",
          "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
          "minLength": 3,
          "maxLength": 3
        },
        "seo_settings": {
          "type": "object",
          "description": "Search-engine settings. Omitted fields are generated from the name and description; a slug already in use gets a numeric suffix. Send at least one field.",
          "minProperties": 1,
          "properties": {
            "title": {
              "type": "string",
              "description": "Search-engine title for the product page.",
              "minLength": 1,
              "maxLength": 255
            },
            "description": {
              "type": "string",
              "description": "Search-engine description for the product page.",
              "maxLength": 1000
            },
            "slug": {
              "type": "string",
              "description": "URL slug of the product page. Lowercase letters, digits and dashes.",
              "pattern": "^[a-z0-9-]+$",
              "minLength": 1,
              "maxLength": 150
            }
          }
        }
      },
      "required": [
        "store_id",
        "name",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "price",
      "description",
      "currency",
      "seo_settings"
    ]
  },
  {
    "name": "ecommerce_products_preview-type-change",
    "title": "Preview product type change",
    "annotations": {
      "title": "Preview product type change",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Show, without changing anything, what changing products between physical, service and digital would\ndo: which are blocked and why, which become Inactive, which sales channels they leave and which data\nstays stored but unused. Call it before changing the type. Booking, subscription, print on demand,\ngift card and donation products are not supported. 402 product_type_not_allowed: the store's plan\ndoes not allow the type. Errors return the upstream code in `message`, as `[Ecommerce:<code>]\n<reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/change-type/preview",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "product_ids": {
          "type": "array",
          "description": "The products to change, up to 10000.",
          "minItems": 1,
          "maxItems": 10000,
          "items": {
            "type": "string",
            "description": "product_ids parameter"
          }
        },
        "type": {
          "type": "string",
          "description": "The type to change the products to.",
          "enum": [
            "physical",
            "service",
            "digital"
          ]
        }
      },
      "required": [
        "store_id",
        "product_ids",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "product_ids",
      "type"
    ]
  },
  {
    "name": "ecommerce_products_sort-all",
    "title": "Sort all products",
    "annotations": {
      "title": "Sort all products",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Set how the store's All products list (the whole catalogue, not one category) is ordered: `sort`\npicks a sort (title, price, inventory, date added or bestsellers) or `custom` for the hand-arranged\norder, and `moves` place products right after another one. Choosing a sort keeps the hand-arranged\norder, so `custom` brings it back. `moves` act on the order currently shown (the sent `sort`, else\nthe store's sort, else the hand-arranged order), save the result as the new hand-arranged order and\nswitch the list to `custom`. Returns the sort now in effect.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/orders/batch",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "sort": {
          "type": "string",
          "description": "Sort as `<field>-<asc|desc>`; bestsellers counts units sold in the last 90 days. The hand-arranged order is kept, and `custom` shows it again.",
          "enum": [
            "custom",
            "bestsellers-desc",
            "title-asc",
            "title-desc",
            "price-asc",
            "price-desc",
            "inventory-asc",
            "inventory-desc",
            "created-desc",
            "created-asc"
          ]
        },
        "moves": {
          "type": "array",
          "description": "Up to 1000 moves, applied in request order to the order currently shown. Moves save the result as the hand-arranged order and switch the list to `custom`. IDs not in the list are ignored.",
          "minItems": 1,
          "maxItems": 1000,
          "items": {
            "type": "object",
            "description": "moves parameter",
            "properties": {
              "id": {
                "type": "string",
                "description": "Product to move."
              },
              "after_id": {
                "type": "string",
                "description": "Product to place it right after; null moves it to the start, an ID not in the list to the end."
              }
            },
            "required": [
              "id",
              "after_id"
            ]
          }
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "sort",
      "moves"
    ]
  },
  {
    "name": "ecommerce_products_upload-and-attach-image",
    "title": "Upload and attach a product image",
    "annotations": {
      "title": "Upload and attach a product image",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Fetch a raster image (JPEG, PNG, GIF or WebP, max 15MB) from a URL and attach it to a product in a\nsingle call. Image downloads require HTTPS on port 443 without embedded credentials. At most one redirect\nis allowed, and its destination must meet the same requirements. Private or reserved network\ndestinations, unsupported URLs and longer redirect chains are rejected. The image is virus-scanned\nand validated by content, then stored on the CDN. Set is_thumbnail to make it the product's primary image.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store the product belongs to."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to attach the image to."
        },
        "image_url": {
          "type": "string",
          "description": "Publicly reachable URL of a raster image (JPEG, PNG, GIF or WebP), maximum 15MB. Fetching\nthe image requires HTTPS on port 443 without embedded credentials. At most one redirect\nis allowed; its destination must meet the same URL requirements. Private or reserved\nnetwork destinations, unsupported URLs and longer redirect chains are rejected. The image\nis fetched, virus-scanned and validated by content, then stored on the CDN. SVG is not\naccepted. Provide either this or object_name.",
          "maxLength": 2048
        },
        "object_name": {
          "type": "string",
          "description": "Key returned by the upload-url endpoint. Provide this instead of image_url to attach an uploaded image.",
          "maxLength": 1024
        },
        "is_thumbnail": {
          "type": "boolean",
          "description": "When true, the image becomes the product's thumbnail (primary image). When omitted, it becomes the\nthumbnail only if the product does not have one yet."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "image_url",
      "object_name",
      "is_thumbnail"
    ]
  },
  {
    "name": "ecommerce_sales-channels_list",
    "title": "List sales channels",
    "annotations": {
      "title": "List sales channels",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a store's active sales channels with their full metadata.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list sales channels for."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_sales-channels_create",
    "title": "Create a sales channel",
    "annotations": {
      "title": "Create a sales channel",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a sales channel for a store. A \"custom\" channel is headless: build your own frontend and keep\nyour catalog, orders, shipping and payments in sync through the Ecommerce API. A \"quick-link\" channel\nis a hosted one-page store whose handle is auto-generated.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the sales channel for."
        },
        "type": {
          "type": "string",
          "description": "Sales channel type. \"custom\" is a headless channel: it requires a name and takes an optional public url.\n\"quick-link\" is a one-page store whose handle is auto-generated; it supports neither name nor url.",
          "enum": [
            "custom",
            "quick-link"
          ]
        },
        "name": {
          "type": "string",
          "description": "Merchant-facing custom name. Required for custom channels; not supported for quick-link.",
          "maxLength": 100
        },
        "url": {
          "type": "string",
          "description": "Optional public url for the channel. Custom channels only; not supported for quick-link.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "type",
      "name",
      "url"
    ]
  },
  {
    "name": "ecommerce_sales-channels_update",
    "title": "Update sales channel",
    "annotations": {
      "title": "Update sales channel",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Update a custom sales channel. The merchant-facing `name` and the public `url`\n(returned as the channel `domain`) can be changed. Pass `null` to clear a value.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels/{sales_channel_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the sales channel."
        },
        "sales_channel_id": {
          "type": "string",
          "description": "The ID of the sales channel to update."
        },
        "name": {
          "type": "string",
          "description": "Merchant-facing custom name shown in the sales channels list. Pass null to clear it.",
          "maxLength": 100
        },
        "url": {
          "type": "string",
          "description": "Public address where the custom sales channel lives. Pass null to clear it.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "sales_channel_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "url"
    ]
  },
  {
    "name": "ecommerce_shipping_list-providers",
    "title": "List shipping providers",
    "annotations": {
      "title": "List shipping providers",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List who can deliver a shipping rate of this store: `manual` (the store's own rate) and the carriers\navailable for the store's country, e.g. Omniva or LP Express. Pass an `id` as `provider_id` when\ncreating or updating a shipping rate. Connecting a carrier account is done in the store admin.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/providers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_shipping_update-rate",
    "title": "Update a shipping rate",
    "annotations": {
      "title": "Update a shipping rate",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Change a rate of a shipping zone. Omitted fields keep their value. The subtotal and weight\nconditions are replaced as a whole when any of them is sent: send every condition the rate should\nkeep, because an omitted one is removed and the rate is then offered to more carts. Amounts are in\nthe smallest currency unit, weights in grams. 400 codes: shipping_rate_provider_unavailable,\nshipping_rate_name_required (moving a carrier rate to `manual` without a name). 404:\nshipping_zone_not_found, shipping_rate_not_found. 409: shipping_rate_provider_managed (the rate\nbelongs to a provider changed only in the store admin). Errors return the upstream code in\n`message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}/rates/{rate_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "zone_id": {
          "type": "string",
          "description": "Shipping zone ID from the shipping zones list."
        },
        "rate_id": {
          "type": "string",
          "description": "Shipping rate ID from the zone `rates` in the shipping zones list."
        },
        "provider_id": {
          "type": "string",
          "description": "Omit to keep the rate's provider. `manual` for the store's own rate, or a carrier `id` from the shipping providers list."
        },
        "name": {
          "type": "string",
          "description": "Omit to keep the name. Required when moving a carrier rate to `manual`.",
          "minLength": 1,
          "maxLength": 100
        },
        "amount": {
          "type": "integer",
          "description": "New price in the smallest unit of the zone currency. 0 is free shipping.",
          "minimum": 0
        },
        "min_subtotal": {
          "type": "integer",
          "description": "Offer the rate from this cart subtotal (inclusive), in the smallest currency unit. 0 or null: no minimum. Use subtotal or weight conditions, not both.",
          "minimum": 0
        },
        "max_subtotal": {
          "type": "integer",
          "description": "Offer the rate below this cart subtotal (exclusive), in the smallest currency unit. 0 or null: no maximum.",
          "minimum": 0
        },
        "min_weight": {
          "type": "integer",
          "description": "Offer the rate from this total cart weight in grams (inclusive). 0 or null: no minimum.",
          "minimum": 0
        },
        "max_weight": {
          "type": "integer",
          "description": "Offer the rate below this total cart weight in grams (exclusive). 0 or null: no maximum.",
          "minimum": 0
        },
        "preselected": {
          "type": "boolean",
          "description": "Select this rate by default at checkout. Clears the default from other rates of the zone whose subtotal range overlaps."
        }
      },
      "required": [
        "store_id",
        "zone_id",
        "rate_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "provider_id",
      "name",
      "amount",
      "min_subtotal",
      "max_subtotal",
      "min_weight",
      "max_weight",
      "preselected"
    ]
  },
  {
    "name": "ecommerce_shipping_create-rate",
    "title": "Create a shipping rate",
    "annotations": {
      "title": "Create a shipping rate",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Add a flat shipping rate to a shipping zone. Shoppers in the zone's countries can pick it at\ncheckout. Amounts are in the smallest unit of the zone currency and weights in grams. Limit the rate\nto a cart subtotal range or a cart weight range, not both. `preselected: true` makes it the default\nand clears the default from other rates whose subtotal range overlaps. Carrier rates use a\n`provider_id` from the shipping providers list; prices calculated by a carrier at checkout are not\nsupported. 400 codes: shipping_rate_provider_unavailable. 404: shipping_zone_not_found. 409:\nshipping_rate_limit_reached (a zone holds at most 25 rates). Errors return the upstream code in\n`message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}/rates",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "zone_id": {
          "type": "string",
          "description": "Shipping zone ID from the shipping zones list."
        },
        "provider_id": {
          "type": "string",
          "description": "Who delivers: `manual` (default) for the store's own rate, or a carrier `id` from the shipping providers list."
        },
        "name": {
          "type": "string",
          "description": "Name shoppers see at checkout. Required for a `manual` rate; a carrier rate takes the carrier's name.",
          "minLength": 1,
          "maxLength": 100
        },
        "amount": {
          "type": "integer",
          "description": "Price in the smallest unit of the zone currency (e.g. cents). 0 is free shipping.",
          "minimum": 0
        },
        "min_subtotal": {
          "type": "integer",
          "description": "Offer the rate from this cart subtotal (inclusive), in the smallest currency unit. 0 or null: no minimum. Use subtotal or weight conditions, not both.",
          "minimum": 0
        },
        "max_subtotal": {
          "type": "integer",
          "description": "Offer the rate below this cart subtotal (exclusive), in the smallest currency unit. 0 or null: no maximum.",
          "minimum": 0
        },
        "min_weight": {
          "type": "integer",
          "description": "Offer the rate from this total cart weight in grams (inclusive). 0 or null: no minimum.",
          "minimum": 0
        },
        "max_weight": {
          "type": "integer",
          "description": "Offer the rate below this total cart weight in grams (exclusive). 0 or null: no maximum.",
          "minimum": 0
        },
        "preselected": {
          "type": "boolean",
          "description": "Select this rate by default at checkout. Clears the default from other rates of the zone whose subtotal range overlaps."
        }
      },
      "required": [
        "store_id",
        "zone_id",
        "amount"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "provider_id",
      "name",
      "amount",
      "min_subtotal",
      "max_subtotal",
      "min_weight",
      "max_weight",
      "preselected"
    ]
  },
  {
    "name": "ecommerce_shipping_set-store",
    "title": "Set store shipping",
    "annotations": {
      "title": "Set store shipping",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Set the flat-rate shipping price for a store, creating the shipping zone if it does not exist yet.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to configure shipping for."
        },
        "price": {
          "type": "integer",
          "description": "Flat shipping rate in the smallest currency unit (e.g. cents). Use 0 for free shipping.",
          "minimum": 0
        }
      },
      "required": [
        "store_id",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "price"
    ]
  },
  {
    "name": "ecommerce_shipping_update-zone",
    "title": "Update a shipping zone",
    "annotations": {
      "title": "Update a shipping zone",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Rename a shipping zone, replace its countries, or both; its rates stay unchanged. `countries`\nreplaces the zone's whole list: a country or province left out stops shipping through this zone, and\nshoppers there can no longer check out unless another zone covers it. Send the zone's current\ncountries with the change applied. A country or province another zone covers returns 409\nshipping_zone_country_taken and nothing changes; remove it from that zone first. Errors return the\nupstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "zone_id": {
          "type": "string",
          "description": "Shipping zone ID from the shipping zones list."
        },
        "name": {
          "type": "string",
          "description": "New zone name. Omit to keep it.",
          "minLength": 1,
          "maxLength": 100
        },
        "countries": {
          "type": "array",
          "description": "The zone's full country list. It replaces the current one: a country or province left out stops shipping through this zone. Omit to only rename.",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "countries parameter"
          }
        }
      },
      "required": [
        "store_id",
        "zone_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "countries"
    ]
  },
  {
    "name": "ecommerce_shipping_list-zones",
    "title": "List shipping zones",
    "annotations": {
      "title": "List shipping zones",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List the store's shipping zones, oldest first: the countries each ships to and its rates with price,\nsubtotal and weight conditions and default selection. Use it to see where the store ships and at\nwhat cost, and to get zone and rate IDs. A rate with a non-null `managed_by` from a provider the\nshipping providers list does not return is changed only in the store admin. Amounts are in the\nsmallest currency unit.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/zones",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_shipping_create-zone",
    "title": "Create a shipping zone",
    "annotations": {
      "title": "Create a shipping zone",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a shipping zone for countries or provinces no zone of the store covers yet, with one flat\nrate at `price` charged in the store's default currency. Omit `provinces` to cover the whole\ncountry. Other zones are not changed. A country or province can belong to only one zone: one already\ncovered returns 409 shipping_zone_country_taken and nothing is created; list the shipping zones to\nsee which zone covers it. Errors return the upstream code in `message`, as `[Ecommerce:<code>]\n<reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping/zones",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "name": {
          "type": "string",
          "description": "Zone name the store owner sees in the admin.",
          "minLength": 1,
          "maxLength": 100
        },
        "countries": {
          "type": "array",
          "description": "Countries the zone ships to. A country or province can belong to only one zone of the store.",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "countries parameter"
          }
        },
        "price": {
          "type": "integer",
          "description": "Price of the zone's first flat rate in the smallest currency unit (e.g. cents). 0 is free shipping.",
          "minimum": 0
        }
      },
      "required": [
        "store_id",
        "name",
        "countries",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "countries",
      "price"
    ]
  },
  {
    "name": "ecommerce_stores_delete",
    "title": "Delete store",
    "annotations": {
      "title": "Delete store",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Soft-delete a store owned by your account.\n\nThe underlying store data is preserved; only the store is marked as deleted.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to delete."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_update",
    "title": "Update store",
    "annotations": {
      "title": "Update store",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Update a store. Only the name can be changed for now: it is trimmed and must be 1-255 characters;\nno other store field changes. To change the legal company name or contact details, update the store\ndetails instead. Plans are managed in hPanel only.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "name": {
          "type": "string",
          "description": "name parameter",
          "minLength": 1,
          "maxLength": 255
        }
      },
      "required": [
        "store_id",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name"
    ]
  },
  {
    "name": "ecommerce_stores_update-settings",
    "title": "Update store settings",
    "annotations": {
      "title": "Update store settings",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Change the store's legal company name, contact email, language, business address, invoice logo or\nmeasurement system. Send at least one field; omitted fields keep their values. In `company_address`\nonly the sent fields change, and null clears one. The store name (rename the store instead) and the\nstore country cannot be changed here. The contact email receives order notifications and is shown to\nshoppers. Returns the store details after the change. 400: the logo is not an image on the store\nCDN, the email is refused, or the store has no contact email yet and none was sent. 403: delegated\naccess cannot change store details. Errors return the upstream code in `message`, as\n`[Ecommerce:<code>] <reason>`.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/details",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "company_name": {
          "type": "string",
          "description": "Legal company name printed on invoices.",
          "minLength": 1,
          "maxLength": 255
        },
        "company_email": {
          "type": "string",
          "description": "Store contact email. Order notifications go to it and shoppers see it."
        },
        "language": {
          "type": "string",
          "description": "Store language: a code as returned (e.g. `EN`, `SA`) or a lowercase ISO 639-1 code, e.g. `ar` (Arabic, saved as `SA`)."
        },
        "company_address": {
          "type": "object",
          "description": "Business address fields to change; omitted fields keep their values, null clears one. The country cannot be changed.",
          "properties": {
            "address_1": {
              "type": "string",
              "description": "address_1 parameter",
              "maxLength": 255
            },
            "city": {
              "type": "string",
              "description": "city parameter",
              "maxLength": 255
            },
            "province_code": {
              "type": "string",
              "description": "province_code parameter",
              "maxLength": 255
            },
            "postal_code": {
              "type": "string",
              "description": "postal_code parameter",
              "maxLength": 255
            },
            "phone": {
              "type": "string",
              "description": "phone parameter",
              "maxLength": 255
            }
          }
        },
        "invoice_logo_url": {
          "type": "string",
          "description": "Logo URL: an https image already on the store CDN. Send null or an empty string to remove the logo.",
          "maxLength": 250
        },
        "measurement_system": {
          "type": "string",
          "description": "Unit system for product weights and dimensions.",
          "enum": [
            "metric",
            "imperial"
          ]
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "company_name",
      "company_email",
      "language",
      "company_address",
      "invoice_logo_url",
      "measurement_system"
    ]
  },
  {
    "name": "ecommerce_stores_list",
    "title": "Get stores",
    "annotations": {
      "title": "Get stores",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Retrieve the stores associated with your account.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_create",
    "title": "Create store",
    "annotations": {
      "title": "Create store",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a new store for your account.\n\nA primary sales channel is created alongside the store.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores",
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "name parameter",
          "maxLength": 255
        },
        "country_code": {
          "type": "string",
          "description": "ISO 3166-1 alpha-2 country code.",
          "minLength": 2,
          "maxLength": 2
        },
        "company_email": {
          "type": "string",
          "description": "company_email parameter"
        },
        "company_name": {
          "type": "string",
          "description": "company_name parameter"
        },
        "language": {
          "type": "string",
          "description": "ISO 639-1 language code.",
          "minLength": 2,
          "maxLength": 2
        },
        "sales_channel": {
          "type": "object",
          "description": "sales_channel parameter",
          "properties": {
            "type": {
              "type": "string",
              "description": "Sales channel type. Only \"custom\" channels can be created via the API.",
              "enum": [
                "custom"
              ]
            },
            "external_id": {
              "type": "string",
              "description": "External identifier for the sales channel.",
              "maxLength": 255
            }
          }
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "country_code",
      "company_email",
      "company_name",
      "language",
      "sales_channel"
    ]
  },
  {
    "name": "ecommerce_stores_metadata",
    "title": "Get store metadata",
    "annotations": {
      "title": "Get store metadata",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Get a store's readiness metadata: whether payment methods and shipping are configured,\nplus its default currency. Useful to verify prerequisites before building a storefront.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/metadata",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to read metadata for."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_quick-link-social-profiles",
    "title": "Get Quick Link social profiles",
    "annotations": {
      "title": "Get Quick Link social profiles",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Get the public Facebook, Instagram and TikTok profile URLs shown on the store's Quick Link page.\n`social_profiles` is null when the store has no Quick Link.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/quick-link/social-profiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_update-quick-link-social-profiles",
    "title": "Update Quick Link social profiles",
    "annotations": {
      "title": "Update Quick Link social profiles",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Add, change or clear the Facebook, Instagram and TikTok links on the store's Quick Link page. Send a\nfull HTTP or HTTPS profile URL, or null to remove a link; omitted networks keep their links. Returns\nall three saved values. 403: the store has no Quick Link, or delegated access cannot change store\ndetails.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/quick-link/social-profiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "facebook": {
          "type": "string",
          "description": "Full profile URL, or null to remove the link.",
          "maxLength": 2048
        },
        "instagram": {
          "type": "string",
          "description": "Full profile URL, or null to remove the link.",
          "maxLength": 2048
        },
        "tiktok": {
          "type": "string",
          "description": "Full profile URL, or null to remove the link.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "facebook",
      "instagram",
      "tiktok"
    ]
  },
  {
    "name": "ecommerce_stores_set-tax-model",
    "title": "Set store tax model",
    "annotations": {
      "title": "Set store tax model",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Set how the store collects tax: `included_in_product_price` (the shopper pays the product price and\nthe tax is part of it) or `calculated_on_top` (tax is added as a separate line at checkout). It\napplies to the rates of the store's tax regions; shoppers outside every region pay no tax either\nway. Open checkouts pick up the change when their items, address, discounts or shipping change;\nplaced orders keep their totals. Returns the store details after the change. 403: delegated access\ncannot change the tax model.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-model",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "tax_model": {
          "type": "string",
          "description": "`included_in_product_price`: the tax is part of the product price. `calculated_on_top`: tax is added as a separate line at checkout.",
          "enum": [
            "included_in_product_price",
            "calculated_on_top"
          ]
        }
      },
      "required": [
        "store_id",
        "tax_model"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "tax_model"
    ]
  },
  {
    "name": "ecommerce_taxes_list-tax-region-countries",
    "title": "List tax region countries",
    "annotations": {
      "title": "List tax region countries",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List the countries a tax region can contain, each with the province codes to send for it. For a\ncountry with a non-empty `provinces` list send the province codes the region covers; otherwise send\n`provinces: []`. The list does not exclude countries another region already covers.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-regions/countries",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_taxes_update-tax-region",
    "title": "Update a tax region",
    "annotations": {
      "title": "Update a tax region",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Rename a tax region and replace its countries. `countries` replaces the saved list: a country or\nprovince left out is removed from the region and its shoppers stop paying tax until another region\ncovers it. Read the region first and send its full list with the change applied. The region's tax\nrate is kept. Errors return the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-regions/{tax_region_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "tax_region_id": {
          "type": "string",
          "description": "Tax region ID from the tax regions list."
        },
        "name": {
          "type": "string",
          "description": "The region name the store owner sees. Omit to keep it.",
          "minLength": 1,
          "maxLength": 250
        },
        "countries": {
          "type": "array",
          "description": "The full country list for the region. It replaces the saved list, so include every country to keep.",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "countries parameter"
          }
        }
      },
      "required": [
        "store_id",
        "tax_region_id",
        "countries"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "countries"
    ]
  },
  {
    "name": "ecommerce_taxes_list-tax-regions",
    "title": "List tax regions",
    "annotations": {
      "title": "List tax regions",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List all of the store's tax regions. A tax region is a named group of countries, or of provinces\nsuch as `us-ca`, that share one tax rate; a shopper is taxed by the region covering their billing\ncountry, and shoppers outside every region pay no tax. Each region returns its countries and\n`tax_rates` (empty when no rate is set). A country or province belongs to at most one region.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-regions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_taxes_create-tax-region",
    "title": "Create a tax region",
    "annotations": {
      "title": "Create a tax region",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Create a tax region for countries no other region of the store covers, with codes from the tax\nregion countries list. The region charges no tax until its rate is set. 400: a country not allowed\nin tax regions (tax_region_country_not_allowed), or a country or province already in another region.\nErrors return the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-regions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "name": {
          "type": "string",
          "description": "The region name the store owner sees.",
          "minLength": 1,
          "maxLength": 250
        },
        "countries": {
          "type": "array",
          "description": "The countries in the region, each once. A country or province can be in only one region of the store.",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "countries parameter"
          }
        }
      },
      "required": [
        "store_id",
        "name",
        "countries"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "countries"
    ]
  },
  {
    "name": "ecommerce_taxes_set-tax-region-rate",
    "title": "Set a tax region rate",
    "annotations": {
      "title": "Set a tax region rate",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Set the rate shoppers from a tax region pay. A region has one rate: this creates it when the region\nhas none and otherwise replaces its code and rate. Open checkouts pick up the new rate when their\nitems, address, discounts or shipping change; placed orders keep their tax. To stop charging tax in\na region, delete it. 409 tax_region_has_multiple_tax_rates: the region already has more than one\nrate; delete and recreate it. Errors return the upstream code in `message`, as `[Ecommerce:<code>]\n<reason>`.",
    "method": "PUT",
    "path": "/api/ecommerce/v1/stores/{store_id}/tax-regions/{tax_region_id}/tax-rate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "tax_region_id": {
          "type": "string",
          "description": "Tax region ID from the tax regions list."
        },
        "code": {
          "type": "string",
          "description": "The tax name shown to shoppers, such as VAT or GST.",
          "minLength": 1,
          "maxLength": 50
        },
        "rate": {
          "type": "number",
          "description": "The rate as a percentage with at most 3 decimal places; 21 means 21%.",
          "format": "float",
          "minimum": 0.001,
          "maximum": 100
        },
        "is_applied_to_shipping": {
          "type": "boolean",
          "description": "Whether the rate is also charged on shipping. Omit to keep the current value (false for a new rate)."
        }
      },
      "required": [
        "store_id",
        "tax_region_id",
        "code",
        "rate"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "code",
      "rate",
      "is_applied_to_shipping"
    ]
  },
  {
    "name": "ecommerce_product-variants_update-in-batch",
    "title": "Update product variants in batch",
    "annotations": {
      "title": "Update product variants in batch",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Update up to 100 existing variants in place by id — title, SKU, inventory, stock tracking\nand prices. Variants omitted from the request are left untouched. Prices replace the variant's\nexisting prices in full. Returns the updated variants.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/batch",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product whose variants are being updated."
        },
        "variants": {
          "type": "array",
          "description": "Variants to update in place by id, up to 100. Variants omitted from the list are left untouched.",
          "minItems": 1,
          "maxItems": 100,
          "items": {
            "type": "object",
            "description": "variants parameter",
            "properties": {
              "variant_id": {
                "type": "string",
                "description": "The id of the variant to update."
              },
              "title": {
                "type": "string",
                "description": "The variant title.",
                "minLength": 1,
                "maxLength": 255
              },
              "sku": {
                "type": "string",
                "description": "The variant SKU.",
                "maxLength": 255
              },
              "inventory_quantity": {
                "type": "integer",
                "description": "Units in stock.",
                "minimum": 0
              },
              "manage_inventory": {
                "type": "boolean",
                "description": "Whether stock is tracked for this variant."
              },
              "prices": {
                "type": "array",
                "description": "The full list of prices for the variant, replacing the existing ones. A free item is amount: 0.",
                "minItems": 1,
                "maxItems": 50,
                "items": {
                  "type": "object",
                  "description": "prices parameter",
                  "properties": {
                    "amount": {
                      "type": "integer",
                      "description": "Price in the smallest currency unit (e.g. cents).",
                      "minimum": 0
                    },
                    "sale_amount": {
                      "type": "integer",
                      "description": "Optional sale price in the smallest currency unit; must be lower than amount.",
                      "minimum": 0
                    },
                    "currency": {
                      "type": "string",
                      "description": "ISO 4217 currency code. Defaults to the store's default currency.",
                      "minLength": 3,
                      "maxLength": 3
                    }
                  },
                  "required": [
                    "amount"
                  ]
                }
              }
            },
            "required": [
              "variant_id"
            ]
          }
        }
      },
      "required": [
        "store_id",
        "product_id",
        "variants"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "variants"
    ]
  },
  {
    "name": "ecommerce_product-variants_delete",
    "title": "Delete a product variant",
    "annotations": {
      "title": "Delete a product variant",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Delete a single variant from the product.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/{variant_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product that owns the variant."
        },
        "variant_id": {
          "type": "string",
          "description": "The ID of the variant to delete."
        }
      },
      "required": [
        "store_id",
        "product_id",
        "variant_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_product-variants_list",
    "title": "List product variants",
    "annotations": {
      "title": "List product variants",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List a product's variants, ordered by rank, with their options, prices and inventory.\nPrices are integers in the smallest currency unit and live on variants.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to list variants for."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_product-variants_create",
    "title": "Create a product variant",
    "annotations": {
      "title": "Create a product variant",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Add a variant to a product along one or more option dimensions (e.g. Size, Color). Options\nmissing from the product are created automatically; provide a value for every option the\nproduct already has. Prices are integers in the smallest currency unit and default to the\nstore currency. Returns the created variant.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to add the variant to."
        },
        "title": {
          "type": "string",
          "description": "The variant title. Defaults to the option values joined with ' / ' (e.g. 'Red / L').",
          "maxLength": 255
        },
        "sku": {
          "type": "string",
          "description": "The variant SKU.",
          "maxLength": 255
        },
        "options": {
          "type": "array",
          "description": "Option name/value pairs that distinguish this variant, e.g. [{name: Size, value: M}]. Options missing from the product are created; provide a value for every option the product already has.",
          "minItems": 1,
          "maxItems": 10,
          "items": {
            "type": "object",
            "description": "options parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "Option name, e.g. Size.",
                "minLength": 1,
                "maxLength": 255
              },
              "value": {
                "type": "string",
                "description": "Option value for this variant, e.g. M.",
                "minLength": 1,
                "maxLength": 255
              }
            },
            "required": [
              "name",
              "value"
            ]
          }
        },
        "prices": {
          "type": "array",
          "description": "Prices per currency. Amounts are integers in the smallest currency unit. A free item is amount: 0.",
          "minItems": 1,
          "maxItems": 50,
          "items": {
            "type": "object",
            "description": "prices parameter",
            "properties": {
              "amount": {
                "type": "integer",
                "description": "Price in the smallest currency unit (e.g. cents).",
                "minimum": 0
              },
              "sale_amount": {
                "type": "integer",
                "description": "Optional sale price in the smallest currency unit; must be lower than amount.",
                "minimum": 0
              },
              "currency": {
                "type": "string",
                "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
                "minLength": 3,
                "maxLength": 3
              }
            },
            "required": [
              "amount"
            ]
          }
        },
        "inventory_quantity": {
          "type": "integer",
          "description": "Units in stock. Defaults to 0.",
          "minimum": 0
        },
        "manage_inventory": {
          "type": "boolean",
          "description": "Whether stock is tracked for this variant. Defaults to false."
        }
      },
      "required": [
        "store_id",
        "product_id",
        "options"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "title",
      "sku",
      "options",
      "prices",
      "inventory_quantity",
      "manage_inventory"
    ]
  },
  {
    "name": "ecommerce_webhooks_list-deliveries",
    "title": "List ecommerce webhook deliveries",
    "annotations": {
      "title": "List ecommerce webhook deliveries",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List an endpoint's deliveries, newest first, with their status, attempt count, latest error and\ncancellation reason. Deliveries are not ordered by event time and may repeat an event for a retry.\nUse it to see whether a receiver got an event and why a delivery failed.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}/deliveries",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_delivery",
    "title": "Get an ecommerce webhook delivery",
    "annotations": {
      "title": "Get an ecommerce webhook delivery",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Return one delivery with every attempt: receiver status code, duration, the first 2048 bytes of the\nresponse and the failure code. 404 webhook_delivery_not_found. Errors return the upstream code in\n`message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}/deliveries/{delivery_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        },
        "delivery_id": {
          "type": "string",
          "description": "Delivery ID from the deliveries list."
        }
      },
      "required": [
        "store_id",
        "endpoint_id",
        "delivery_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_get",
    "title": "Get an ecommerce webhook",
    "annotations": {
      "title": "Get an ecommerce webhook",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Get a subscription owned by your store, without signing secrets.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_delete",
    "title": "Delete an ecommerce webhook",
    "annotations": {
      "title": "Delete an ecommerce webhook",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "description": "Delete a subscription owned by your store, retaining delivery audit records.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_event-payload",
    "title": "Get an ecommerce webhook event payload",
    "annotations": {
      "title": "Get an ecommerce webhook event payload",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Return the full event envelope captured when the event happened, byte for byte as stored. For a truncated\ndelivery this is the full payload its pointer refers to. Never rebuilt from current product or order\nstate. Payloads are kept for 30 days after the event; reading does not extend that. 404\nwebhook_event_not_found. 410 webhook_payload_expired: the 30-day retention has ended. 503\nwebhook_payload_unavailable: retry later. Errors return the upstream code in `message`, as\n`[Ecommerce:<code>] <reason>`.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/events/{event_id}/payload",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "event_id": {
          "type": "string",
          "description": "Event ID (`msg_` prefix): a delivery `event_id`, or `data.event_id` in a truncated delivery body."
        }
      },
      "required": [
        "store_id",
        "event_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_list",
    "title": "List ecommerce webhooks",
    "annotations": {
      "title": "List ecommerce webhooks",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "List your store's subscriptions for external automation systems, without signing secrets.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_list-samples",
    "title": "List ecommerce webhook samples",
    "annotations": {
      "title": "List ecommerce webhook samples",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    },
    "description": "Build example events of one type from the store's newest matching orders, fulfillments or products,\nshaped exactly like real deliveries, for setting up an integration. Orders match by state:\n`order.paid` by captured or refunded payment, `order.refunded` by refunded payment,\n`order.cancelled` by cancellation, `order.fulfilled` by fulfilled, shipped or returned fulfillment\nstatus; `fulfillment.cancelled` by cancelled fulfillments; `product.deleted` by deleted products,\nwith only their ID. When nothing matches, returns one static example with this store's ID. Samples\nare unsigned and not stored: nothing is sent, no delivery history is added, and `data` is always\ncomplete.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/samples",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "type": {
          "type": "string",
          "description": "Catalog event type to sample.",
          "enum": [
            "order.placed",
            "order.paid",
            "order.cancelled",
            "order.refunded",
            "order.fulfilled",
            "fulfillment.created",
            "fulfillment.updated",
            "fulfillment.cancelled",
            "product.created",
            "product.updated",
            "product.deleted"
          ]
        },
        "limit": {
          "type": "integer",
          "description": "Maximum samples to return (1-10, default 3). The static example is always a single sample.",
          "minimum": 1,
          "maximum": 10
        }
      },
      "required": [
        "store_id",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_send-test-event",
    "title": "Send a test ecommerce webhook event",
    "annotations": {
      "title": "Send a test ecommerce webhook event",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "description": "Send one signed test event with static example content to the endpoint's saved URL and return the\nreceiver's answer with the exact payload sent. This is a real HTTP request that can trigger the\nreceiver's automation. Signed like real deliveries, with every live signing secret. Disabled\nendpoints can be tested; testing never enables an endpoint, changes its health, retries, or adds\ndelivery history. A receiver failure or timeout is reported in `test.error` with status 200. 409\ncodes: webhook_endpoint_revoked, webhook_store_inactive. 429 webhook_test_rate_limited: ten tests\nper endpoint per minute; retry after `Retry-After` seconds. 503 webhook_test_unavailable: retry\nlater. Errors return the upstream code in `message`, as `[Ecommerce:<code>] <reason>`.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}/test",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        },
        "type": {
          "type": "string",
          "description": "Event type of the test event; any catalog type. Defaults to the endpoint's first subscribed type.",
          "enum": [
            "order.placed",
            "order.paid",
            "order.cancelled",
            "order.refunded",
            "order.fulfilled",
            "fulfillment.created",
            "fulfillment.updated",
            "fulfillment.cancelled",
            "product.created",
            "product.updated",
            "product.deleted"
          ]
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "type"
    ]
  }
];
export default tools;
