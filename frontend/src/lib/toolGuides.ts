// Per-generator guidance shown below each tool and written into the prerendered HTML.
// Every entry is written for that specific document: when it is used, what its fields mean,
// a filled-in example with fictional figures, and questions people actually ask about it.

export interface ToolGuide {
  intro: string;
  whenToUse: string[];
  fields: Array<{ name: string; meaning: string }>;
  example: { title: string; head: string[]; rows: string[][]; note: string };
  tips: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  "gst-invoice": {
    intro:
      "A GST tax invoice is the document a registered seller issues when goods or services are supplied and GST is charged. The buyer uses it to claim input tax credit, so a missing GSTIN or a wrong tax split can cost your customer money. This generator lays out the fields Rule 46 of the CGST Rules expects and works out the tax for you.",
    whenToUse: [
      "You are registered under GST and are selling taxable goods or services.",
      "A business customer needs an invoice they can use for input tax credit.",
      "You sell to a customer in another state and need to charge IGST instead of CGST and SGST.",
    ],
    fields: [
      { name: "Place of Supply", meaning: "The state where the supply is treated as made. It decides whether the tax is split into CGST and SGST or charged as IGST." },
      { name: "P.O. Number", meaning: "The customer's purchase order reference, which many accounts teams need before they will pay." },
      { name: "Reverse Charge", meaning: "Shows whether the buyer, not you, pays the GST on this supply. For most ordinary sales it is No." },
      { name: "HSN / SAC", meaning: "The classification code for each goods or services line. The number of digits depends on your turnover." },
    ],
    example: {
      title: "Example: office services invoice within one state (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Annual maintenance contract, office printers", "1", "₹12,000", "₹12,000"],
        ["Black toner cartridge", "3", "₹2,400", "₹7,200"],
      ],
      note: "Taxable value ₹19,200. At an illustrative 18% rate, CGST is ₹1,728 and SGST is ₹1,728, so the invoice total is ₹22,656. Use the rate that applies to your own goods or services.",
    },
    tips: [
      "Check the customer's GSTIN character by character. One wrong digit makes their credit claim fail.",
      "Keep invoice numbers in one running series; see our guide on invoice numbering rules.",
      "If you sell exempt goods or are in the composition scheme, a bill of supply is the correct document instead.",
    ],
    faqs: [
      { q: "Is the GST invoice generator suitable for B2B sales?", a: "Yes. It carries the supplier and recipient GSTIN, HSN or SAC codes, place of supply and the tax split a business customer needs. It does not generate e-invoice IRNs, so businesses that must e-invoice need the government portal for that step." },
      { q: "How do I decide between CGST plus SGST and IGST?", a: "If you and the place of supply are in the same state, the tax is split equally into CGST and SGST. If they are in different states, the whole amount is IGST." },
    ],
  },

  "general-bill": {
    intro:
      "A general bill, also called a cash memo, is the simple receipt a shop gives for everyday sales. It lists what was bought, the price and the total, without any tax columns. It suits businesses that are not registered under GST, or sales where GST is not being charged.",
    whenToUse: [
      "You run a small shop, stall or home business with no GST registration.",
      "You need a quick written record of a cash sale for the customer.",
      "You want a neat bill to share on WhatsApp instead of a handwritten slip.",
    ],
    fields: [
      { name: "Description", meaning: "The name of each item sold. A short, clear name is enough." },
      { name: "Quantity and Rate", meaning: "How many units were sold and the price per unit. The line amount is calculated automatically." },
      { name: "Discount", meaning: "An optional percentage taken off the total, shown on the bill so the customer can see it." },
      { name: "UPI ID", meaning: "If you add it in your profile, the bill prints a QR code so the customer can pay on the spot." },
    ],
    example: {
      title: "Example: stationery shop cash memo (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["A5 notebook", "5", "₹60", "₹300"],
        ["Gel pen", "10", "₹10", "₹100"],
        ["Stapler", "1", "₹150", "₹150"],
      ],
      note: "The total is ₹550. There is no tax line because this seller is not charging GST.",
    },
    tips: [
      "Do not show GST on a bill if you are not registered; that is not allowed.",
      "Write the shop's phone number so customers can reach you about returns.",
      "Keep a saved copy of every bill in My Documents for your own records.",
    ],
    faqs: [
      { q: "What is the difference between a cash memo and a GST invoice?", a: "A cash memo lists items and prices with no tax breakdown. A GST invoice is issued by a registered seller, shows GST separately and lets the buyer claim input tax credit." },
      { q: "Can I use this bill if I am registered under GST?", a: "Registered sellers who charge GST should issue a tax invoice instead. Use the GST invoice generator for that." },
    ],
  },

  "payment-receipt": {
    intro:
      "A payment receipt proves that money changed hands. It names who paid, how much, for what and how, and it is the document people ask for after paying an advance, an instalment or a final balance. Unlike an invoice, it asks for nothing; it only acknowledges payment.",
    whenToUse: [
      "A customer pays an advance and wants written proof.",
      "You receive a part payment and need to show what is still due.",
      "You are paid in cash or by UPI and want a record both sides can keep.",
    ],
    fields: [
      { name: "Being payment towards", meaning: "The reason for the payment, such as an advance for a job or the second instalment of fees." },
      { name: "Payment Mode", meaning: "Cash, UPI, cheque or bank transfer. It makes the record easier to match with a bank statement." },
      { name: "Transaction / Cheque Ref.", meaning: "The UPI reference, cheque number or transfer ID for a digital payment." },
      { name: "Balance Due (₹)", meaning: "What the customer still owes after this payment. Leave it empty if everything is settled." },
    ],
    example: {
      title: "Example: advance for interior work (fictional)",
      head: ["Detail", "Entry"],
      rows: [
        ["Received from", "Mrs. Sunita Deshmukh"],
        ["Amount received", "₹15,000"],
        ["Being payment towards", "Advance, first instalment of ₹50,000 interior work"],
        ["Payment mode", "UPI, ref 4172 9082 1135"],
        ["Balance due", "₹35,000"],
      ],
      note: "The advance and the balance add up to the agreed ₹50,000, so both sides can see what is left to pay.",
    },
    tips: [
      "Always write the balance on part-payment receipts so there is no argument later.",
      "For cash payments, many people also ask for the signature of the person receiving the money.",
      "A receipt is not a GST invoice; if you are registered, you still need to issue a tax invoice for the supply.",
    ],
    faqs: [
      { q: "Is a payment receipt the same as an invoice?", a: "No. An invoice asks for payment; a receipt confirms it was received. See our guide on invoice vs bill vs receipt." },
      { q: "Does a receipt need a revenue stamp?", a: "A one-rupee revenue stamp is commonly used on cash receipts above ₹5,000, but practice and rules vary, so follow the policy of whoever asked for the receipt." },
    ],
  },

  "quotation-estimate": {
    intro:
      "A quotation tells a customer what a job will cost before they commit. It lists the scope, the prices and how long the offer stays open. It is an offer, not a bill, so nothing is owed until the customer accepts and the work is done.",
    whenToUse: [
      "A customer asks for a price before ordering.",
      "You are bidding for a job and want your offer in writing.",
      "You want the agreed scope on paper before work starts, to avoid later disputes.",
    ],
    fields: [
      { name: "Valid Until (days)", meaning: "How many days the quoted prices hold. After that you may revise them." },
      { name: "Project / Enquiry Ref.", meaning: "The customer's enquiry number or your own reference, so the quote can be tied to a conversation." },
      { name: "Scope / Item", meaning: "Each part of the work or each product, priced on its own line." },
      { name: "GST rate", meaning: "Add it if you are registered, so the customer sees the all-in price they will pay." },
    ],
    example: {
      title: "Example: shop signboard quotation (fictional figures)",
      head: ["Scope", "Qty", "Rate", "Amount"],
      rows: [
        ["Signboard design, three revisions", "1", "₹3,500", "₹3,500"],
        ["LED sign fabrication, 4 × 2 ft", "1", "₹14,000", "₹14,000"],
        ["Installation at site", "1", "₹1,500", "₹1,500"],
      ],
      note: "The quotation total before tax is ₹19,000, valid for 15 days. GST, if applicable, is added at the rate for the work.",
    },
    tips: [
      "Say what is not included. It saves more arguments than anything else on a quote.",
      "Put a validity period on every quote; material prices change.",
      "Once the customer accepts, issue a proper invoice. A quotation cannot be used for input tax credit.",
    ],
    faqs: [
      { q: "What is the difference between a quotation and an estimate?", a: "A quotation is a firm price offer. An estimate is a best guess that may change. The generator works for both; just state clearly which one it is." },
      { q: "Can a quotation be used as an invoice?", a: "No. A quotation is an offer. After the supply you must issue an invoice or bill." },
    ],
  },

  "purchase-order": {
    intro:
      "A purchase order is the buyer's written instruction to a supplier to deliver specific goods at agreed prices. It starts the paper trail of a purchase and gives the supplier something to invoice against. It is issued by the buyer, not the seller.",
    whenToUse: [
      "Your business is ordering stock, materials or supplies from a vendor.",
      "You want delivery terms and prices fixed in writing before the order ships.",
      "Your accounts team needs a reference number to match against the supplier's invoice.",
    ],
    fields: [
      { name: "Delivery Terms", meaning: "When and where the goods must arrive, and who bears transport cost." },
      { name: "Shipping Method", meaning: "How the goods travel: courier, supplier vehicle, transporter or pick-up." },
      { name: "Warehouse Code", meaning: "Your internal code for the receiving location, useful if you run several stores or godowns." },
      { name: "HSN", meaning: "The goods classification code, which helps the supplier invoice correctly." },
    ],
    example: {
      title: "Example: office supplies order (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["A4 copier paper, 75 GSM (ream)", "40", "₹235", "₹9,400"],
        ["Ball pens, black (box of 50)", "6", "₹310", "₹1,860"],
      ],
      note: "The order value before tax is ₹11,260. The delivery terms might read: deliver to the main office within 5 working days, transport paid by supplier.",
    },
    tips: [
      "Give every PO a unique number and quote it on the supplier's invoice.",
      "State the payment terms, such as 30 days from delivery, directly on the order.",
      "Keep the PO until the goods are received and the invoice is matched.",
    ],
    faqs: [
      { q: "Who issues a purchase order, the buyer or the seller?", a: "The buyer issues it. The seller replies with a confirmation and later an invoice." },
      { q: "Is a purchase order a legal document?", a: "It records the terms the buyer proposes. Once the seller accepts it, it generally forms the basis of the contract. For high-value purchases, ask a legal professional." },
    ],
  },

  "delivery-challan": {
    intro:
      "A delivery challan travels with goods when they move without a tax invoice, for example sent for job work or on approval. It records what was sent, to whom, by which vehicle and where. It is a transport document; it does not ask the receiver to pay.",
    whenToUse: [
      "You send goods for job work or repair and will invoice later.",
      "Goods go to a customer on approval or for a trial.",
      "Goods are moved between your own branches or godowns.",
    ],
    fields: [
      { name: "Vehicle Number", meaning: "The registration number of the transporting vehicle, which officers can check against the goods on the road." },
      { name: "Driver Contact", meaning: "A phone number for the driver or transporter in case of delay." },
      { name: "Dispatch Through", meaning: "Who is carrying the goods: your own vehicle, a transporter or a courier." },
      { name: "Destination", meaning: "The place the goods are going to, which may differ from the receiver's billing address." },
    ],
    example: {
      title: "Example: fabric sent for job work (fictional figures)",
      head: ["Goods", "Qty", "Rate", "Value"],
      rows: [["Cotton fabric rolls, 40 m each, for job work", "12", "₹3,200", "₹38,400"]],
      note: "The total goods value shown is ₹38,400. No sale is recorded yet. For higher-value consignments, check whether an e-way bill is also needed.",
    },
    tips: [
      "Write the value of the goods even though no sale is happening yet; transport rules look at it.",
      "Keep copies for the sender, the transporter and the receiver.",
      "Raise the tax invoice when the goods are finally supplied; a challan does not replace it.",
    ],
    faqs: [
      { q: "When is a delivery challan used instead of an invoice?", a: "When goods move without a sale at that moment, such as job work, supply on approval or transfers. See our guide on delivery challan vs invoice." },
      { q: "Do I need an e-way bill with a challan?", a: "Rules depend on the consignment value and the type of movement. Check the current e-way bill rules or ask your accountant before moving high-value goods." },
    ],
  },

  "rent-receipt": {
    intro:
      "A rent receipt confirms that a tenant paid the landlord for a given month. Salaried tenants often need it to support a House Rent Allowance claim, so each receipt should name the property, the period and the amount. This generator creates one receipt per month in a clean format.",
    whenToUse: [
      "You pay rent and your employer asks for rent receipts for HRA.",
      "You are a landlord who wants to give tenants a clear written record.",
      "You need a receipt for a month where rent was paid in cash.",
    ],
    fields: [
      { name: "Rent Period (Month/Year)", meaning: "The month the rent covers, for example November 2026. Use one receipt per month." },
      { name: "Property Address", meaning: "The full address of the rented home, matching your rent agreement." },
      { name: "Payment Mode", meaning: "Cash, UPI or bank transfer. Digital payments leave a record that supports the receipt." },
      { name: "Landlord PAN", meaning: "Needed when yearly rent is above ₹1 lakh, if your employer asks for it for HRA." },
    ],
    example: {
      title: "Example: monthly rent receipt (fictional)",
      head: ["Detail", "Entry"],
      rows: [
        ["Tenant", "Rohan Patil"],
        ["Landlord", "Mrs. Anjali Kulkarni"],
        ["Rent period", "November 2026"],
        ["Amount", "₹18,000"],
        ["Payment mode", "Bank transfer"],
      ],
      note: "Rent of ₹18,000 a month is ₹2,16,000 a year, so your employer is likely to ask for the landlord's PAN.",
    },
    tips: [
      "Make the receipts match the amounts you actually paid.",
      "Pay by bank transfer where you can, so there is a record next to the receipt.",
      "Keep the rent agreement together with the receipts.",
    ],
    faqs: [
      { q: "Is a rent receipt required for HRA?", a: "Employers usually ask for rent receipts as proof of payment. Check your employer's policy; our guide on rent receipts for HRA explains what to include." },
      { q: "Can I make a rent receipt for several months at once?", a: "It is cleaner and safer to make one receipt for each month, with its own period and date." },
    ],
  },

  "salary-slip": {
    intro:
      "A salary slip, or payslip, shows an employee what they earned in a month and what was deducted. Employees use it for loans, visas and rental applications, so it needs to be clear and add up. There is no single legal format for a payslip; this generator uses the standard earnings-and-deductions layout.",
    whenToUse: [
      "You are a small employer who pays staff without payroll software.",
      "An employee needs a payslip for a bank loan or visa application.",
      "You want a monthly record of earnings and deductions on file.",
    ],
    fields: [
      { name: "Pay Period (Month/Year)", meaning: "The month the salary covers." },
      { name: "Employee ID", meaning: "Your internal number for the employee, which helps when you have several staff." },
      { name: "Designation", meaning: "The job title as it appears in the appointment letter." },
      { name: "Working Days", meaning: "How many days the employee was paid for, which matters when pay depends on attendance." },
    ],
    example: {
      title: "Example: monthly payslip (fictional figures)",
      head: ["Component", "Type", "Amount"],
      rows: [
        ["Basic pay", "Earning", "₹25,000"],
        ["House rent allowance", "Earning", "₹10,000"],
        ["Special allowance", "Earning", "₹5,000"],
        ["Provident fund (employee share)", "Deduction", "₹1,800"],
        ["Professional tax", "Deduction", "₹200"],
      ],
      note: "Gross earnings are ₹40,000 and deductions are ₹2,000, so net pay is ₹38,000. The deduction amounts here are illustrative; use the ones that apply to your employee.",
    },
    tips: [
      "Check that earnings minus deductions equals the net pay shown.",
      "Use the same layout every month so slips are easy to compare.",
      "Statutory deductions depend on your location and size; ask an accountant before applying them.",
    ],
    faqs: [
      { q: "Is there a legal format for a salary slip?", a: "There is no single prescribed format for all employers. A payslip should show the employer, employee, period, earnings, deductions and net pay." },
      { q: "Can freelancers use a salary slip?", a: "A salary slip is for an employer-employee relationship. Freelancers should issue an invoice for their work." },
    ],
  },

  "driver-salary": {
    intro:
      "A driver salary receipt records the monthly pay given to a personal or company driver. The driver signs it as proof of receipt, and some employers ask for it when reimbursing car expenses. It should reflect a real payment for a real period.",
    whenToUse: [
      "You employ a personal driver and want a signed record of each month's pay.",
      "Your employer reimburses driver salary under a car policy and asks for receipts.",
      "You run a small fleet and need simple monthly records for each driver.",
    ],
    fields: [
      { name: "Vehicle Number", meaning: "The registration number of the vehicle the driver operates." },
      { name: "Salary Period (Month/Year)", meaning: "The month the salary is for." },
      { name: "Driving Licence No.", meaning: "The driver's licence number, which some employers ask for in their records." },
      { name: "Amount", meaning: "The amount actually paid, in figures and in words." },
    ],
    example: {
      title: "Example: monthly driver salary receipt (fictional)",
      head: ["Detail", "Entry"],
      rows: [
        ["Driver", "Mahesh Jadhav"],
        ["Salary period", "November 2026"],
        ["Amount paid", "₹16,000"],
        ["Vehicle", "MH-00-AB-0000 (sample)"],
        ["Payment mode", "Bank transfer"],
      ],
      note: "Ask the driver to sign the printed receipt, and keep it with the bank transfer record.",
    },
    tips: [
      "Issue the receipt only for money actually paid.",
      "Pay by bank transfer where possible, so the record is easy to verify.",
      "Check your employer's reimbursement policy; it decides what proof is needed.",
    ],
    faqs: [
      { q: "Does a driver need to sign the receipt?", a: "A signature makes the receipt much more convincing. Print it and ask the driver to sign." },
      { q: "Can this receipt be used for reimbursement?", a: "Only if your employer's policy allows it and the payment was real. Never create a receipt for money not paid." },
    ],
  },

  "fuel-bill": {
    intro:
      "A fuel receipt records one purchase of petrol, diesel or CNG: the fuel type, the litres, the rate and the total. This generator is for keeping a tidy record of genuine purchases, or for a business that supplies fuel. It is not a replacement for a pump receipt and must not be used to claim fuel you did not buy.",
    whenToUse: [
      "You run a transport business and record the fuel put into your own vehicles.",
      "You sell fuel, for example at a small dealership, and need to issue a bill.",
      "You want a neat record of a real purchase whose original slip is faded.",
    ],
    fields: [
      { name: "Fuel Type / Grade", meaning: "Petrol, diesel, CNG or a premium grade." },
      { name: "Nozzle Number", meaning: "The dispenser nozzle used, as printed on pump slips." },
      { name: "Odometer (km)", meaning: "The vehicle's reading at the time, which helps match fuel use with trips." },
      { name: "Pump / Outlet Code", meaning: "The fuel station's outlet reference, if you have it." },
    ],
    example: {
      title: "Example: petrol purchase (fictional figures)",
      head: ["Fuel", "Quantity", "Rate per litre", "Amount"],
      rows: [["Petrol", "20.00 L", "₹104.50", "₹2,090"]],
      note: "The rate is treated as inclusive of VAT and excise, because petrol and diesel are outside GST. 20 litres at ₹104.50 is ₹2,090.",
    },
    tips: [
      "Enter the real quantity and rate; the total follows from them.",
      "Petrol and diesel are outside GST, so a fuel bill does not show CGST or SGST.",
      "If you lose a pump slip, ask the pump for a duplicate and be honest with whoever asked for it.",
    ],
    faqs: [
      { q: "Why is there no GST on a fuel bill?", a: "Petrol, diesel and natural gas are currently outside GST. The price already includes central excise and state VAT." },
      { q: "Can I use a generated fuel receipt for reimbursement?", a: "Only for fuel you actually bought and only if your employer accepts it. It is not proof of purchase on its own. See our guide on fuel bills for reimbursement." },
    ],
  },

  "restaurant-bill": {
    intro:
      "A restaurant bill lists the dishes served, the quantities and the GST, and it is what the guest pays at the end of a meal. Getting the details right matters because the bill also shows your FSSAI licence number and the tax charged. This generator handles dine-in, takeaway and delivery bills.",
    whenToUse: [
      "You run a restaurant, cafe, cloud kitchen or tiffin service.",
      "You need a clean printed bill for a table.",
      "You supply food for an event and need an itemised bill.",
    ],
    fields: [
      { name: "Table Number", meaning: "Which table the order belongs to, helpful for dine-in service." },
      { name: "Dine-in / Takeaway / Delivery", meaning: "The order type, which can matter for packaging charges." },
      { name: "Steward / Server", meaning: "The staff member who served the table." },
      { name: "FSSAI License No.", meaning: "Your food licence or registration number. Food businesses are expected to show it on bills." },
    ],
    example: {
      title: "Example: dine-in bill for two (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Paneer butter masala", "2", "₹260", "₹520"],
        ["Butter naan", "6", "₹45", "₹270"],
        ["Sweet lassi", "2", "₹80", "₹160"],
      ],
      note: "The food total is ₹950. With an illustrative 5% GST of ₹47.50, the bill comes to ₹997.50. Many standalone restaurants charge 5% GST without input tax credit; confirm the rate for your business.",
    },
    tips: [
      "Show your GSTIN if you are registered, along with the FSSAI number.",
      "If you add a service charge, make it clear it is optional. Consumer authorities have said it cannot be forced on guests.",
      "Keep a numbered series of bills, even for table orders.",
    ],
    faqs: [
      { q: "What GST do restaurants charge?", a: "Most standalone restaurants charge 5% GST without input tax credit, but the rate depends on your business type. Confirm with your accountant." },
      { q: "Is the FSSAI number mandatory on a restaurant bill?", a: "Food businesses are expected to show their FSSAI licence or registration number on bills. Check the current FSSAI rules for your category." },
    ],
  },

  "hotel-stay-bill": {
    intro:
      "A hotel stay bill covers the room, the nights stayed and any extras such as meals and laundry. It also carries the check-in and check-out dates and the guest count, which guests need for expense claims. The GST on room rent depends on the room tariff, so the bill should state it clearly.",
    whenToUse: [
      "You run a hotel, guest house, homestay or lodge.",
      "A guest needs an itemised invoice for a business trip claim.",
      "You want a record of extras like meals or laundry alongside the room charge.",
    ],
    fields: [
      { name: "Room Number and Category", meaning: "Which room the guest used and whether it was standard, deluxe or a suite." },
      { name: "Check-in and Check-out", meaning: "The dates of the stay, which fix the number of nights charged." },
      { name: "Guests", meaning: "How many people stayed, often asked for in expense reports." },
      { name: "HSN / SAC", meaning: "The code for accommodation or related services, if you are registered." },
    ],
    example: {
      title: "Example: two-night stay (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Deluxe room, per night", "2", "₹3,200", "₹6,400"],
        ["Breakfast, per person", "4", "₹250", "₹1,000"],
      ],
      note: "The total before GST is ₹7,400. GST on room rent depends on the declared tariff slab, so confirm the current rate before issuing the bill.",
    },
    tips: [
      "Put the guest's company name and GSTIN on the bill if they ask, so they can claim credit.",
      "List extras on separate lines. Guests dislike a single lump figure.",
      "Check the current GST slab for your room tariff, as rates have been revised before.",
    ],
    faqs: [
      { q: "Can a guest claim GST on a hotel bill?", a: "A registered business guest can claim input tax credit on eligible stays if the invoice shows their GSTIN and the tax. Confirm eligibility with an accountant." },
      { q: "Do I charge GST on the whole hotel bill?", a: "Room rent and food or services can have different rates. List them separately and apply the correct rate to each." },
    ],
  },

  "cab-trip-receipt": {
    intro:
      "A cab trip receipt records one journey: pick-up, drop, distance and the charges. Owner-operators and small travel agencies use it to give customers proof of the fare, and customers use it for reimbursement. App-based rides already come with their own invoice; this tool is for the rides you run yourself.",
    whenToUse: [
      "You own a cab or run a small taxi or travel service.",
      "A corporate customer needs a receipt for each trip.",
      "You do outstation trips and want fare, toll and night charges listed clearly.",
    ],
    fields: [
      { name: "Pickup Location and Drop Location", meaning: "Where the trip started and ended." },
      { name: "Distance (km)", meaning: "The kilometres travelled, which supports the fare." },
      { name: "Vehicle Model", meaning: "The make and type of car used." },
      { name: "Trip Date", meaning: "The date the journey took place." },
    ],
    example: {
      title: "Example: airport drop (fictional figures)",
      head: ["Charge", "Qty", "Rate", "Amount"],
      rows: [
        ["Airport drop, 28 km", "1", "₹1,150", "₹1,150"],
        ["Toll charges", "1", "₹85", "₹85"],
        ["Night charge", "1", "₹150", "₹150"],
      ],
      note: "The total comes to ₹1,385. Whether GST applies, and at what rate, depends on how the operator is registered and taxed.",
    },
    tips: [
      "List tolls and parking separately; customers can check them against their own records.",
      "Write the real trip date and route. Receipts that look estimated get rejected.",
      "If you are GST-registered, use the GST option and show your GSTIN.",
    ],
    faqs: [
      { q: "Can I use a cab receipt for reimbursement?", a: "Many employers accept cab receipts if they show the date, route and amount. Follow your own company's policy." },
      { q: "Is GST charged on cab fares?", a: "It depends on the operator's registration and the way the service is supplied. Confirm the correct treatment with an accountant." },
    ],
  },

  "wifi-internet-bill": {
    intro:
      "An internet or broadband bill lists the plan, the billing cycle and the charges for a customer's connection. Small local operators, PG owners and resellers use it to bill monthly. Customers working from home also ask for it when claiming an internet allowance.",
    whenToUse: [
      "You run a local broadband or cable internet service.",
      "You share an internet connection among tenants or flatmates and bill them.",
      "You resell connectivity and need a clear monthly bill.",
    ],
    fields: [
      { name: "Plan Speed", meaning: "The speed promised under the plan, such as 100 Mbps." },
      { name: "Billing Cycle", meaning: "The period the charge covers, for example 1 to 30 November." },
      { name: "Data Quota", meaning: "The usage cap if there is one, or unlimited." },
      { name: "Account Number", meaning: "The customer's account or connection reference." },
    ],
    example: {
      title: "Example: monthly broadband bill (fictional figures)",
      head: ["Charge", "Qty", "Rate", "Amount"],
      rows: [
        ["Fibre 100 Mbps, monthly plan", "1", "₹799", "₹799"],
        ["Router rental", "1", "₹100", "₹100"],
      ],
      note: "The charges come to ₹899. Internet services are generally taxed at 18% GST, which adds ₹161.82 for a total of ₹1,060.82. Check the rate for your own service.",
    },
    tips: [
      "Show the billing cycle dates so the customer knows what period they are paying for.",
      "Put the payment due date and your UPI ID on the bill.",
      "Keep an account number for each customer; it keeps repeat bills tidy.",
    ],
    faqs: [
      { q: "Can I bill tenants for shared Wi-Fi with this?", a: "Yes. List each tenant's share as a line and add the billing period. Only charge GST if you are registered." },
      { q: "What GST applies to internet bills?", a: "Telecom and internet services are generally taxed at 18% for registered providers. Confirm for your situation." },
    ],
  },

  "medical-pharmacy-bill": {
    intro:
      "A pharmacy bill lists each medicine sold, with the doctor and patient details a chemist is expected to record. The drug licence number belongs on it, and medicines are sold at MRP, which already includes GST. This generator gives chemists and clinics a clear bill with those fields in place.",
    whenToUse: [
      "You run a chemist shop or a clinic dispensary.",
      "A patient needs an itemised bill for an insurance or reimbursement claim.",
      "You sell medical supplies and need a bill with the doctor's details.",
    ],
    fields: [
      { name: "Doctor Name and Doctor Reg. No.", meaning: "The prescribing doctor and registration number, recorded for prescription medicines." },
      { name: "Patient Age", meaning: "The patient's age, which chemists commonly note on the bill." },
      { name: "Drug License No.", meaning: "Your pharmacy's drug licence number, which should appear on the bill." },
      { name: "HSN", meaning: "The classification code for the medicine or item." },
    ],
    example: {
      title: "Example: pharmacy bill (fictional figures)",
      head: ["Medicine", "Qty", "Rate", "Amount"],
      rows: [
        ["Paracetamol 500 mg, strip of 10", "2", "₹28", "₹56"],
        ["ORS sachet", "5", "₹22", "₹110"],
        ["Cough syrup 100 ml", "1", "₹96", "₹96"],
      ],
      note: "The bill totals ₹262. Medicines are sold at MRP that already includes GST, so chemists usually show the GST breakup instead of adding tax on top. If you only know the MRP, work out the pre-tax value first.",
    },
    tips: [
      "Never sell above MRP, and keep batch and expiry details in your own records.",
      "Insurance claims usually need the doctor's name and the prescription, so write them clearly.",
      "Keep the drug licence number visible on every bill.",
    ],
    faqs: [
      { q: "Is the drug licence number required on a pharmacy bill?", a: "A pharmacy is expected to show its drug licence number on its bills. Check the rules that apply to your licence." },
      { q: "Is GST added on top of the MRP?", a: "No. The MRP of a medicine already includes GST, so the bill shows the tax within the MRP." },
    ],
  },

  "electrician-bill": {
    intro:
      "An electrician's bill should show what material went into the job and what the labour cost, as two separate groups. Customers trust it more when wire sizes, MCB ratings and the warranty are written down. This generator keeps materials and labour apart and lets you switch GST on or off.",
    whenToUse: [
      "You do wiring, fan and light fitting or repair work for households or shops.",
      "A customer wants a written record of materials used and the work done.",
      "A landlord or housing society needs a bill for maintenance records.",
    ],
    fields: [
      { name: "Site / Job Address", meaning: "Where the work was done, which matters when you serve flats or offices with several units." },
      { name: "Type of Work", meaning: "A short description such as rewiring, fan fitting or fault repair." },
      { name: "Technician Name", meaning: "The electrician who did the job." },
      { name: "Warranty on Work", meaning: "How long you stand behind your workmanship. Manufacturer warranty on products is separate." },
    ],
    example: {
      title: "Example: fan point wiring (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["MCB 16 A single pole (material)", "4", "₹220", "₹880"],
        ["Copper wire 1.5 sq mm, 90 m coil (material)", "1", "₹2,100", "₹2,100"],
        ["Fan point wiring per point (labour)", "6", "₹300", "₹1,800"],
      ],
      note: "Materials come to ₹2,980, labour to ₹1,800, and the bill totals ₹4,780.",
    },
    tips: [
      "Write ratings and sizes for materials. It protects you if a cheap product fails later.",
      "Mention if you tested the circuit or checked earthing.",
      "Only add GST if you are registered; the option can be switched off.",
    ],
    faqs: [
      { q: "Should materials and labour be shown separately?", a: "Yes. It makes the bill clear and helps customers who need the split for reimbursement. See our electrician invoice format guide." },
      { q: "Do I charge GST as an electrician?", a: "Only if you are registered. Service providers generally need registration once turnover crosses ₹20 lakh a year, or ₹10 lakh in some special-category states." },
    ],
  },

  "plumber-bill": {
    intro:
      "A plumber's bill is easiest to defend when fittings are listed with sizes and the labour is written as its own line. Independent plumbers also use it to show visit charges and the warranty on joints. The generator keeps fittings and labour in separate groups.",
    whenToUse: [
      "You fix leaks, fit taps or lay pipes for homes and shops.",
      "A customer wants proof of the fittings you supplied.",
      "You want your warranty on workmanship written on the bill.",
    ],
    fields: [
      { name: "Site / Job Address", meaning: "Where the work was done." },
      { name: "Type of Work", meaning: "A short description such as leakage repair, tap fitting or tank line work." },
      { name: "Technician Name", meaning: "The plumber who did the job." },
      { name: "Warranty on Work", meaning: "How long you cover joints and fittings you installed." },
    ],
    example: {
      title: "Example: flush tank repair (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["PVC pipe 1.5 inch, 3 m (fittings)", "3", "₹240", "₹720"],
        ["Flush tank fittings set (fittings)", "1", "₹650", "₹650"],
        ["Labour: flush tank repair and pipe replacement", "1", "₹1,200", "₹1,200"],
      ],
      note: "Fittings come to ₹1,370, labour to ₹1,200, and the bill totals ₹2,570.",
    },
    tips: [
      "Write pipe sizes and brands. A tap that looks identical can cost four times as much.",
      "Show a visit charge as its own line, or write that it was waived.",
      "State the warranty on workmanship separately from the manufacturer's warranty.",
    ],
    faqs: [
      { q: "How should a plumber show a visit charge?", a: "As a separate line. If you waive it when the customer books the repair, write that on the bill. See our plumbing invoice format guide." },
      { q: "Can an independent plumber charge GST?", a: "Only if registered. Many small plumbers are below the registration limit and do not charge GST." },
    ],
  },

  "mechanic-bill": {
    intro:
      "A garage bill ties the work to a specific vehicle, so it needs the registration number, the model and the odometer reading. It lists spare parts and labour separately and can carry the next service due date. This generator also has a job card number and a warranty field.",
    whenToUse: [
      "You run a garage or work as a freelance mechanic.",
      "A customer needs proof of service for resale or a warranty claim.",
      "A fleet owner wants a record of every job on each vehicle.",
    ],
    fields: [
      { name: "Vehicle Number and Make / Model", meaning: "Identify the exact vehicle that was serviced." },
      { name: "Odometer (km)", meaning: "The reading at service time, which helps schedule the next service." },
      { name: "Job Card No.", meaning: "Your internal job card reference for the work order." },
      { name: "Next Service Due", meaning: "When the vehicle should come back, by date or kilometres." },
    ],
    example: {
      title: "Example: periodic car service (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Engine oil 5W-30, per litre (spare parts)", "3", "₹520", "₹1,560"],
        ["Oil filter (spare parts)", "1", "₹280", "₹280"],
        ["Labour: periodic service", "1", "₹1,100", "₹1,100"],
      ],
      note: "Parts come to ₹1,840, labour to ₹1,100, and the bill totals ₹2,940.",
    },
    tips: [
      "Always write the registration number; a bill without it could belong to any car.",
      "Record the odometer reading. It proves the service history later.",
      "State which warranty is yours and which belongs to the parts maker.",
    ],
    faqs: [
      { q: "Does a mechanic bill need the vehicle number?", a: "It is good practice. It ties the bill to one vehicle and is useful for warranty and resale." },
      { q: "Can I show parts and labour separately?", a: "Yes. The generator keeps them in separate groups on the bill." },
    ],
  },

  "ac-repair-bill": {
    intro:
      "An AC service bill should say which AC was worked on, what was done and what was replaced. Gas top-ups, capacitors and jet-wash services are the lines customers ask about most, so each deserves its own line. This generator has fields for the AC type, the service and the warranty.",
    whenToUse: [
      "You service, repair or install split and window ACs.",
      "A customer in a flat or office has several units and needs to know which one was fixed.",
      "You want your warranty on gas and parts written down.",
    ],
    fields: [
      { name: "AC Make / Type / Capacity", meaning: "For example Split, 1.5 ton, 3 star, so the bill ties to one unit." },
      { name: "Type of Service", meaning: "Servicing, gas refill, repair, installation or an annual maintenance visit." },
      { name: "Technician Name", meaning: "The person who did the work." },
      { name: "Warranty on Work / Parts", meaning: "What you cover and for how long, such as 30 days on gas top-up." },
    ],
    example: {
      title: "Example: AC servicing with gas top-up (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Fan motor capacitor 2.5 µF (spare parts)", "1", "₹380", "₹380"],
        ["R410A gas top-up (spare parts)", "1", "₹2,200", "₹2,200"],
        ["Split AC jet-wash service (labour)", "2", "₹650", "₹1,300"],
      ],
      note: "Parts and gas come to ₹2,580, labour to ₹1,300, and the bill totals ₹3,880.",
    },
    tips: [
      "Write the refrigerant type and say whether it was a top-up or a full refill.",
      "Name the replaced part, not just 'repair charges'.",
      "Write the warranty duration for each item that has one.",
    ],
    faqs: [
      { q: "How do I show a gas refill on an AC bill?", a: "As its own line with the refrigerant type and whether it was a top-up or a full refill. See our guide on AC repair service bills." },
      { q: "Do I need to charge GST on AC repair?", a: "Only if you are GST-registered. The generator lets you switch GST on or off." },
    ],
  },

  "cleaning-bill": {
    intro:
      "A cleaning bill works best when it says what was cleaned, how big the space was and when. Home deep cleans, sofa shampooing and monthly office housekeeping are billed differently, so this generator has fields for the area, the type of cleaning and a re-clean guarantee.",
    whenToUse: [
      "You run a home, office or sofa cleaning service.",
      "You bill monthly housekeeping to an office or society.",
      "You offer a re-clean promise and want it on the bill.",
    ],
    fields: [
      { name: "Type of Cleaning", meaning: "Deep clean, sofa, bathroom, kitchen or office cleaning." },
      { name: "Area / Size", meaning: "For example 2 BHK or 1,100 sq ft, so the price makes sense." },
      { name: "Service Date", meaning: "The day the cleaning was done." },
      { name: "Re-clean Guarantee", meaning: "Your promise to redo missed spots if reported within a set time." },
    ],
    example: {
      title: "Example: bathroom and kitchen deep clean (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Bathroom deep cleaning, per bathroom (service)", "2", "₹650", "₹1,300"],
        ["Kitchen degreasing (service)", "1", "₹1,400", "₹1,400"],
        ["Chemicals and consumables (materials)", "1", "₹300", "₹300"],
      ],
      note: "Services come to ₹2,700, materials to ₹300, and the bill totals ₹3,000.",
    },
    tips: [
      "Write the size of the space; it explains the price.",
      "For monthly contracts, show the billing period and the number of staff.",
      "Put your re-clean policy on the bill. It gives customers a reason to pay without hesitation.",
    ],
    faqs: [
      { q: "How do I bill a monthly cleaning contract?", a: "Show the billing period, the number of staff, the days worked and the monthly rate. See our guide on cleaning service bill formats." },
      { q: "Should I charge for cleaning chemicals separately?", a: "You can. If your price already includes materials, say so on the bill." },
    ],
  },

  "grocery-bill": {
    intro:
      "A grocery or food-shop bill lists what a customer bought by weight, volume or piece, with the price of each line and a total. It works for a kirana store, dairy, bakery, sweet shop or ice-cream parlour. Food sellers are also expected to show their FSSAI licence or registration number on the bill, so this generator has a field for it.",
    whenToUse: [
      "You run a kirana, general store, dairy, bakery, sweet shop or ice-cream parlour.",
      "A customer, a restaurant or an office wants a written bill for a bulk purchase.",
      "You want to print a UPI QR on the bill so customers can pay on the spot.",
    ],
    fields: [
      { name: "Item and Qty", meaning: "The product name and how much was sold. Use units such as KG, L or NOS so weight-based lines are clear." },
      { name: "FSSAI Licence No.", meaning: "Your food business licence or registration number. Food sellers are expected to show it on bills." },
      { name: "Payment Mode", meaning: "Cash, UPI or card, which helps when you match the day's sales to your bank." },
      { name: "GST", meaning: "Switch it on only if you are registered. Many small shops are below the limit and do not charge GST." },
    ],
    example: {
      title: "Example: weekly grocery bill (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["Basmati rice, per kg", "5", "₹92", "₹460"],
        ["Toor dal, per kg", "2", "₹150", "₹300"],
        ["Sunflower oil, 1 L pouch", "2", "₹135", "₹270"],
        ["Sugar, per kg", "3", "₹46", "₹138"],
        ["Milk, 500 ml", "4", "₹34", "₹136"],
      ],
      note: "The total is ₹1,304. This shop is not registered for GST, so no tax is added.",
    },
    tips: [
      "Write the unit with every quantity. A line that says only 5 invites an argument about kilos versus packets.",
      "Never sell above the printed MRP on packaged goods.",
      "Keep a numbered series even for small bills; it makes the day's closing much easier.",
    ],
    faqs: [
      { q: "Is the FSSAI number required on a grocery bill?", a: "Food businesses are expected to display their FSSAI licence or registration number on their bills and premises. Check the current FSSAI rules for your category." },
      { q: "Can a bakery or ice-cream parlour use this bill?", a: "Yes. It works for any food shop that sells by item, weight or piece. See our guides on bakery and ice-cream parlour bills." },
    ],
  },

  "hardware-bill": {
    intro:
      "A hardware shop bill has to carry sizes, brands and units, because a pipe of one inch and a pipe of three-quarter inch look the same on a short description. It also often travels with the goods, so a delivery address and vehicle number are useful. Contractors and builders ask for HSN-coded bills when they claim input credit.",
    whenToUse: [
      "You sell hardware, electricals, paints, pipes or building material.",
      "A contractor needs an itemised bill for a site and wants HSN codes.",
      "Goods go out on a vehicle and the bill should carry the delivery address.",
    ],
    fields: [
      { name: "Item / Size", meaning: "The product with its size, grade or brand, such as PVC pipe 1 inch, 3 m." },
      { name: "HSN", meaning: "The goods classification code. A registered seller prints it so the buyer can claim credit." },
      { name: "Delivery / Site Address", meaning: "Where the goods are being sent, if different from the billing address." },
      { name: "Customer Order Ref.", meaning: "The buyer's purchase order or job reference, useful for contractors with several sites." },
    ],
    example: {
      title: "Example: small site purchase (fictional figures)",
      head: ["Item", "Qty", "Rate", "Amount"],
      rows: [
        ["PVC pipe 1 inch, 3 m", "10", "₹185", "₹1,850"],
        ["Copper wire 1.5 sq mm, 90 m coil", "2", "₹2,100", "₹4,200"],
        ["Wall putty, 20 kg bag", "3", "₹840", "₹2,520"],
        ["Brass door hinge 4 inch", "12", "₹65", "₹780"],
        ["Wood screws 2 inch, box of 100", "4", "₹90", "₹360"],
      ],
      note: "The total is ₹9,710 with no GST, as this shop is below the registration limit. A registered shop would show HSN and tax on each line.",
    },
    tips: [
      "Write sizes and brands; they settle most return arguments before they start.",
      "State which items cannot be returned, such as cut-to-length pipe or wire.",
      "If you are registered, print the correct HSN and tax rate on each line.",
    ],
    faqs: [
      { q: "Do I need HSN codes on a hardware bill?", a: "A registered seller prints HSN codes on tax invoices; the number of digits depends on turnover. Small unregistered shops can leave them out." },
      { q: "Can I add a vehicle number to the bill?", a: "Yes. The generator has a vehicle number and delivery address field for goods that go out on a vehicle." },
    ],
  },

  "salon-bill": {
    intro:
      "A salon bill should show what service was done, by whom and what products were sold, in separate groups. Customers who book regularly like to see the stylist and the date, and packages and memberships need their own reference. This generator splits services and products and lets you switch GST on or off.",
    whenToUse: [
      "You run a hair salon, beauty parlour, barber shop or spa.",
      "A customer buys a package or membership and wants a clear record.",
      "You sell retail products alongside services and want them listed apart.",
    ],
    fields: [
      { name: "Services and Products", meaning: "Two groups on the bill, so the customer sees the work done and the products bought separately." },
      { name: "Stylist / Therapist", meaning: "The person who did the service, which helps with repeat bookings and staff incentives." },
      { name: "Visit Date", meaning: "The day of the service, which matters for package and refund policies." },
      { name: "Membership / Package No.", meaning: "A reference for prepaid packages so each visit can be deducted properly." },
    ],
    example: {
      title: "Example: salon visit (fictional figures)",
      head: ["Item", "Qty", "Price", "Amount"],
      rows: [
        ["Haircut and blow-dry (service)", "1", "₹600", "₹600"],
        ["Hair spa, medium length (service)", "1", "₹1,200", "₹1,200"],
        ["Threading, eyebrows (service)", "1", "₹60", "₹60"],
        ["Hair serum, 100 ml (product)", "1", "₹450", "₹450"],
      ],
      note: "Services come to ₹1,860, the product to ₹450, and the bill totals ₹2,310. A registered salon would add GST at the rate that applies to its services.",
    },
    tips: [
      "List products apart from services; products can carry a different tax treatment.",
      "Write your redo or correction policy on the bill.",
      "For packages, show how many sessions are left after each visit.",
    ],
    faqs: [
      { q: "Do salons charge GST?", a: "Only once registered. Registered salons generally charge GST on services, and the rate depends on the type of service. Confirm with an accountant." },
      { q: "Can I use one bill for a package and a single visit?", a: "Yes. Use the package number field for prepaid packages and bill single visits normally." },
    ],
  },
};
