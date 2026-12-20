// Short, practical scenarios per generator, shown in a slider under each tool.

export interface Scenario { title: string; text: string }

export const TOOL_SCENARIOS: Record<string, Scenario[]> = {
  "gst-invoice": [
    { title: "Selling to a business in another state", text: "A Pune supplier ships software licences to a company in Gujarat. The place of supply is Gujarat, so the invoice charges IGST as one line instead of splitting it into CGST and SGST. The buyer's GSTIN goes on the invoice so their accountant can claim credit." },
    { title: "Monthly billing to a regular client", text: "A consultant bills the same client every month. Using the same business profile, one invoice number series and a fixed description keeps the records tidy, and the client's accounts team can match each invoice to its purchase order." },
  ],
  "general-bill": [
    { title: "A busy counter on a Saturday", text: "A stationery shop gives a printed bill to customers who buy in bulk, such as a school ordering notebooks. The bill lists quantities and rates, so the school's accountant can check it without calling the shop." },
    { title: "Sharing a bill on WhatsApp", text: "A home baker sends a PDF bill to a customer after delivery. The bill carries a UPI QR, so the customer pays right away and both sides have a written record." },
  ],
  "payment-receipt": [
    { title: "An advance for a booking", text: "A photographer takes ₹10,000 as an advance for a wedding shoot. The receipt names the event date, the amount and the balance due, so nobody has to remember the arrangement months later." },
    { title: "Settling a dispute politely", text: "A customer says they paid last month, and the shop has no record. A dated receipt with the payment reference settles it in a minute, and it is also useful when your accountant matches the books to the bank statement." },
  ],
  "quotation-estimate": [
    { title: "Pricing a small renovation", text: "A contractor quotes for repainting two rooms, listing material, labour and a 10-day validity. The customer can compare it with another quote line by line, and the contractor is protected if paint prices rise." },
    { title: "Turning a quote into a bill", text: "After the customer accepts, the contractor copies the same lines into an invoice. Nothing is renegotiated at the end, because the scope was written down at the start." },
  ],
  "purchase-order": [
    { title: "Restocking a shop", text: "A retailer orders 200 units of a product from a distributor. The purchase order fixes the rate, the delivery date and the payment terms, so the distributor's invoice can be checked against it when the goods arrive." },
    { title: "Controlling office spending", text: "A small firm requires a purchase order for anything above ₹5,000. The owner approves each order before it goes out, which prevents duplicate buying and makes month-end reconciliation easier." },
  ],
  "delivery-challan": [
    { title: "Fabric sent for dyeing", text: "A garment maker sends fabric rolls to a dyeing unit. A challan records the quantity, the vehicle and the purpose, and the final tax invoice is raised later when the finished goods are supplied." },
    { title: "Goods on approval", text: "A furniture dealer sends a sofa to a customer's home for a trial. The challan shows it is not a sale yet. If the customer keeps it, the dealer issues an invoice; if not, the goods come back with the same document." },
  ],
  "rent-receipt": [
    { title: "Claiming HRA at work", text: "A salaried tenant pays ₹18,000 a month. At year end the employer asks for 12 monthly receipts, the landlord's PAN because the rent is above ₹1 lakh a year, and the rent agreement." },
    { title: "A landlord keeping tidy records", text: "A landlord with two flats issues a receipt to each tenant every month. If a tenant claims a month was unpaid, the landlord has a dated record, and the tenant has proof for their employer." },
  ],
  "salary-slip": [
    { title: "A loan application", text: "An employee applies for a home loan and the bank asks for three months of payslips. Clear slips that show earnings, deductions and net pay make the bank's verification quicker." },
    { title: "A small business paying staff", text: "A clinic with six staff prepares payslips at month end. Using the same layout every month means the owner can compare months and answer an employee's questions with the record in hand." },
  ],
  "driver-salary": [
    { title: "A family's personal driver", text: "A family pays their driver ₹16,000 a month by bank transfer. A monthly receipt signed by the driver gives both sides a record, and it helps if an employer's car policy asks for proof." },
    { title: "A small fleet", text: "An owner with three vehicles keeps one receipt per driver per month. At year end the owner can see the total spent on each vehicle's driver without searching through messages." },
  ],
  "fuel-bill": [
    { title: "A transport owner's records", text: "A tempo owner records every fill-up with litres, rate and odometer. Over a month, the figures show that one vehicle gives noticeably fewer kilometres per litre, prompting a check-up before it becomes costly." },
    { title: "A faded pump slip", text: "A salesperson's genuine petrol slip fades before the expense claim. They ask the pump for a duplicate and keep a neat record of the real purchase, and the employer sees the original details." },
  ],
  "restaurant-bill": [
    { title: "A family dinner", text: "A table of four orders starters, mains, breads and drinks. The itemised bill shows each dish, the GST charged and the total, so the family can check it, and the restaurant's FSSAI number is printed at the bottom." },
    { title: "A tiffin service", text: "A home tiffin business bills regular customers weekly. Each bill lists the days served and the rate per meal, and a UPI QR makes it simple for customers to pay." },
  ],
  "hotel-stay-bill": [
    { title: "A business trip", text: "An employee stays two nights and needs a bill for reimbursement. The hotel lists the room, breakfast and laundry separately, and includes the company's GSTIN so the employer can claim credit." },
    { title: "A homestay owner", text: "A homestay in the hills bills weekend guests for the room, meals and a bonfire. Separate lines keep it clear, and guests appreciate seeing what they paid for." },
  ],
  "cab-trip-receipt": [
    { title: "An airport transfer", text: "A cab owner drives a customer to the airport at night. The receipt lists the fare, toll and night charge, which the customer can submit for reimbursement." },
    { title: "A corporate account", text: "A small travel agency bills a company for a month of staff trips. Each trip has its own receipt with date, route and distance, so the company's accounts team can verify them quickly." },
  ],
  "wifi-internet-bill": [
    { title: "A local broadband operator", text: "A cable operator serves 150 homes. Monthly bills show the plan, the billing cycle and the due date, and customers pay by scanning the QR printed on the bill." },
    { title: "Flatmates sharing a connection", text: "Three flatmates split a ₹900 plan. One of them sends a monthly note listing the period and each person's share, which avoids repeated reminders." },
  ],
  "medical-pharmacy-bill": [
    { title: "An insurance claim", text: "A patient buys medicines after a hospital visit and needs to claim them. A bill with the doctor's name, medicine names, quantities and MRP gives the insurer what it asks for." },
    { title: "A clinic dispensary", text: "A small clinic dispenses medicines to patients. Itemised bills help the clinic's accounts and give patients a clear record of what they were given." },
  ],
  "electrician-bill": [
    { title: "Rewiring a flat", text: "An electrician rewires a two-room flat. The bill lists wire coils and MCBs with sizes under materials, and per-point charges under labour, so the owner can see exactly where the money went." },
    { title: "A society's maintenance work", text: "A housing society hires an electrician for common-area lights. A detailed bill with the work done and the warranty helps the society's committee approve payment." },
  ],
  "plumber-bill": [
    { title: "A leaking bathroom pipe", text: "A plumber replaces a pipe and a flush tank fitting. The bill lists the fittings with sizes, a labour line and a visit charge, and states a 30-day warranty on the joints." },
    { title: "A new tap installation", text: "A customer asks for three taps to be fitted. Listing each tap's brand and price, separate from labour, avoids confusion about which tap cost what." },
  ],
  "mechanic-bill": [
    { title: "A periodic car service", text: "A garage changes oil and filters on a hatchback. The bill carries the registration number, the odometer reading and the next service date, which builds a service history the owner can show when selling the car." },
    { title: "A fleet vehicle repair", text: "A delivery business repairs a van. The bill separates parts from labour and references the job card, so the owner can track repair costs per vehicle." },
  ],
  "ac-repair-bill": [
    { title: "Summer servicing rush", text: "A technician services six ACs in one apartment block in a day. Each bill names the unit, the work done and the warranty, so residents know exactly which AC was serviced." },
    { title: "A gas leak repair", text: "A split AC loses cooling. The technician finds a leak, repairs it and refills the gas. The bill lists the repair, the refrigerant type and the quantity, and gives a warranty on the work." },
  ],
  "cleaning-bill": [
    { title: "A move-in deep clean", text: "A cleaning team does a deep clean of a 2 BHK before a family moves in. The bill states the area, the services and a 48-hour re-clean promise." },
    { title: "An office housekeeping contract", text: "An office pays monthly for two cleaners. The bill shows the billing period, the days worked and the monthly rate, so the office manager can approve it quickly." },
  ],
  "grocery-bill": [
    { title: "The monthly ration", text: "A family buys rice, dal, oil and sugar for the month. A bill with weights and rates lets them check the total and compare shops, while the shop has a record for the day." },
    { title: "A bulk order for a small caterer", text: "A caterer buys supplies for a function. An itemised bill with the quantity in kilograms for each item helps them work out the cost per plate." },
  ],
  "hardware-bill": [
    { title: "A contractor's site purchase", text: "A contractor buys pipes, wire and putty for a house. The bill lists sizes and units and the delivery address, so the site supervisor can check the delivery against it." },
    { title: "A regular customer on credit", text: "A shop gives credit to a regular painter. Each bill carries the order reference, so at month end both sides can match the bills to the payment." },
  ],
  "salon-bill": [
    { title: "A bridal package", text: "A salon sells a bridal package with several sessions. The bill shows the package number, and each visit's bill records the session used and the sessions left." },
    { title: "A regular haircut and product sale", text: "A customer gets a haircut and buys a serum. Listing the service and product separately shows what was paid for each, and the stylist's name helps repeat bookings." },
  ],
};
