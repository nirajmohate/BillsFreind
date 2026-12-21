// Long-form explanatory content for the main pages. Plain information, written for readers.

export interface Section {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}

export const PAGE_CONTENT: Record<string, { title: string; sections: Section[] }> = {
  home: {
    title: "A practical guide to billing documents for small businesses in India",
    sections: [
      {
        h: "Which document do you actually need?",
        p: ["Small businesses often use the words bill, invoice and receipt as if they meant the same thing. They do not, and using the wrong one can cause delays in payment or trouble at tax time. The table below shows what each document is for."],
        table: {
          head: ["Document", "Who issues it", "Used when", "Asks for payment?"],
          rows: [
            ["Tax invoice", "A GST-registered seller", "Goods or services are supplied and GST is charged", "Yes"],
            ["Cash memo / bill", "Any seller", "A simple sale, usually paid at the counter", "No, usually paid on the spot"],
            ["Payment receipt", "Whoever receives money", "After a payment is received", "No, it confirms payment"],
            ["Quotation", "Seller", "Before a sale, to offer a price", "No, it is an offer"],
            ["Purchase order", "Buyer", "To order goods from a supplier", "No, it is an order"],
            ["Delivery challan", "Sender of goods", "Goods move without a sale at that moment", "No"],
            ["Salary slip", "Employer", "Each month, to show pay and deductions", "No"],
          ],
        },
      },
      {
        h: "What a good bill contains",
        p: ["Whatever you sell, a bill is easier to trust when it has the same basic parts. Missing parts are the most common reason customers or accountants send a bill back."],
        list: [
          "Your business name, address and contact number, so the customer knows who issued it.",
          "A unique bill or invoice number in a running series, and the date.",
          "The customer's name, and their address or GSTIN if they are a business.",
          "Each item or service on its own line with quantity, unit and rate.",
          "Taxes, if you are registered, shown separately from the price of the goods.",
          "The total payable, ideally in figures and in words.",
          "Payment details such as a UPI ID, and any terms such as a return policy.",
        ],
      },
      {
        h: "GST in plain words",
        p: [
          "Goods and Services Tax is charged on most supplies in India, but only businesses that are registered for GST charge it. Whether you must register depends on your yearly turnover, what you sell and the state you operate in, so check the current limits on the GST portal or with an accountant.",
          "When you are registered, you issue a tax invoice. If you sell within your own state, the tax is split into CGST and SGST. If you sell to another state, the whole amount is IGST. Each line of the invoice carries an HSN code for goods or a SAC code for services. Our guides on how to create a GST invoice and how to calculate GST explain each of these steps with examples.",
          "If you are not registered, you must not show GST on your bill. A plain bill with items and a total is the correct document.",
        ],
      },
      {
        h: "Keeping records",
        p: [
          "Whatever documents you issue, keep a copy. Business owners are commonly advised to keep bills and invoices for at least six years, but the period that applies to you depends on the law and your situation, so confirm it with your accountant. A simple habit helps more than a perfect system: use one numbering series, save each document as a PDF with the number and customer name in the file name, and back the folder up.",
        ],
      },
      {
        h: "How BillsFreind handles your data",
        p: [
          "BillsFreind runs in your browser. The details you type, such as your business name, customer names and items, are used to draw the document on your screen and are saved in your own browser storage if you choose to keep them. They are not sent to our servers to make the PDF. If you clear your browser data, your saved profile and documents are removed, so download the PDFs you want to keep.",
        ],
      },
      {
        h: "How to make your first bill",
        p: ["Choose the generator closest to what you sell, fill in your business details once, then add the customer and the items. The totals and tax update as you type. When the preview looks right, download the PDF, print it or send it on WhatsApp. If you are unsure which document to use, start with the table above or read our guide to invoice, bill and receipt differences."],
      },
    ],
  },

  upiQr: {
    title: "Everything you should know about UPI QR codes for your business",
    sections: [
      {
        h: "What a UPI QR code is",
        p: ["A UPI QR code is a square code that holds your UPI ID and, optionally, a name, an amount and a note. When a customer scans it with any UPI app, the app fills in the payment details for them. They confirm and pay, and the money goes straight to your linked bank account. Because the details are filled in automatically, the chance of typing a wrong ID drops."],
      },
      {
        h: "Static and dynamic QR codes",
        p: ["A static QR code contains only your UPI ID, so the customer types the amount. A QR code with a fixed amount is useful for a regular product, such as a monthly fee. A dynamic QR code is created for one transaction, usually by a payment provider or a billing system, and is tied to one bill. The generator on this page creates a standard UPI payment QR from your UPI ID and an optional amount and note."],
      },
      {
        h: "How to create and use one",
        list: [
          "Enter your UPI ID exactly as it appears in your UPI app, for example shopname@bank.",
          "Add your name so customers can see who they are paying.",
          "Add an amount only if every customer pays the same sum.",
          "Download the PNG and test it by paying one rupee to yourself before you print it.",
          "Print it clearly, in a size large enough to scan from a short distance, and place it at your counter or on your bills.",
        ],
      },
      {
        h: "Where to put the QR code",
        p: ["Counter stands, printed bills, invoices sent by WhatsApp and shop windows are the usual places. If you use BillsFreind's bill generators, add your UPI ID to your business profile and the QR code is printed on every bill automatically, so you do not need to attach it separately."],
      },
      {
        h: "Safety tips",
        list: [
          "Check the UPI ID letter by letter. A single wrong character can send money to someone else.",
          "A QR code does not prove that payment arrived. Look for the credit message in your bank or UPI app before you hand over goods.",
          "Do not share your UPI PIN with anyone. You never need a PIN to receive money.",
          "Do not paste a QR code from an unknown source onto your bills. Create it yourself from your own ID.",
        ],
      },
      {
        h: "Troubleshooting",
        p: ["If a customer cannot scan the code, check that it is printed with good contrast, is not too small and is not covered by a shiny surface. If the app says the UPI ID is invalid, compare it with the ID in your own UPI app. If the amount appears wrong, remember that a fixed-amount QR code always shows the amount you typed when you created it. Create a new code when the amount changes."],
      },
    ],
  },

  blog: {
    title: "About these guides",
    sections: [
      {
        h: "What you will find here",
        p: ["These guides are written for small business owners, freelancers, shopkeepers and tradespeople in India who need to bill customers clearly. Some explain the basics, such as the difference between an invoice and a receipt. Others show how to bill for a particular kind of work, such as AC repair, plumbing or a bakery. Every guide has a worked example, and the example figures are always made up."],
      },
      {
        h: "How we write them",
        p: ["We start from a real billing task and write what a person needs to finish it. Where a rule depends on your turnover, your state or your business type, we say so and suggest you confirm with a chartered accountant instead of guessing. We update a guide when a rule changes and show the updated date on the page. If you find a mistake, write to us through the contact page and we will correct it."],
      },
      {
        h: "Where to start",
        list: [
          "New to GST: begin with how to create a GST invoice, then how to calculate GST on an invoice.",
          "Unsure which document to use: read invoice vs bill vs receipt.",
          "Running a shop: see the grocery, bakery, hardware, ice-cream parlour and salon bill guides.",
          "Doing service work: see the AC repair, cleaning, plumbing and electrician guides.",
        ],
      },
    ],
  },

  contact: {
    title: "Getting in touch with BillsFreind",
    sections: [
      {
        h: "What you can write to us about",
        list: [
          "A mistake in a guide or a calculation, so that we can correct it.",
          "A bill format you need that is not yet available as a generator.",
          "A problem using a generator, such as a PDF that does not download.",
          "A question about how your data is handled.",
          "Business or partnership enquiries.",
        ],
      },
      {
        h: "How to help us help you",
        p: ["Tell us which page you were on, what you expected and what happened. If it is a problem with a generator, mention your browser and device, for example Chrome on Android. A screenshot helps. Please do not send passwords, bank details or other private information by email."],
      },
      {
        h: "Replies",
        p: ["BillsFreind is run by a very small team, so replies are not instant. We read every message and answer as soon as we can, usually within a few working days. We cannot give personal tax or legal advice; for that, please speak to a chartered accountant or lawyer."],
      },
    ],
  },

  about: {
    title: "Why BillsFreind exists",
    sections: [
      {
        h: "The problem we wanted to solve",
        p: ["Most small businesses in India still write bills by hand or copy an old Word file each time. Online tools exist, but many ask you to sign up, add a watermark or charge for downloads. We wanted a bill generator that is fast, free and does not make you hand over your data to use it."],
      },
      {
        h: "What the site offers",
        p: ["BillsFreind has generators for GST invoices, cash memos, receipts, quotations, purchase orders, delivery challans, salary slips and for many kinds of shops and trades, plus a UPI QR code maker. Alongside the tools there are written guides that explain the billing rules and formats behind each document."],
      },
      {
        h: "Our principles",
        list: [
          "Free to use: no sign-up, no watermark, no paywall on a basic bill.",
          "Private by design: documents are made in your browser and are not uploaded to our servers.",
          "Honest content: example figures are marked as made up, and we say when a rule needs an accountant's check.",
          "Real records only: the tools are for documents about genuine transactions. Do not use them to create false bills or to claim money you were not owed.",
        ],
      },
      {
        h: "Where we are going next",
        p: ["We plan to add more formats for different trades, more guides and, later, optional features for people who want to save and manage many documents. The basic generators will stay free."],
      },
    ],
  },
};
