// Extra, tool-specific guidance: common mistakes and a pre-send checklist for each generator.

export interface ToolExtra {
  mistakes: Array<{ title: string; text: string }>;
  checklist: string[];
}

export const TOOL_EXTRAS: Record<string, ToolExtra> = {
  "gst-invoice": {
    mistakes: [
      { title: "Wrong tax split", text: "Charging CGST and SGST on a sale to another state, or IGST on a sale within one state. Check the place of supply first." },
      { title: "Missing or mistyped GSTIN", text: "A single wrong character in the buyer's GSTIN can stop them from claiming input tax credit." },
      { title: "Gaps in the number series", text: "Skipped or duplicated invoice numbers draw questions during a GST review." },
    ],
    checklist: ["Supplier and buyer GSTIN match their registration", "HSN or SAC code on every line", "Place of supply selected", "Taxable value, tax and total add up", "Invoice number is the next one in your series"],
  },
  "general-bill": {
    mistakes: [
      { title: "Charging GST without registration", text: "An unregistered seller must not show GST on a bill." },
      { title: "No unit next to the quantity", text: "A line that says only 5 invites arguments about kilos versus packets." },
      { title: "No contact number", text: "Customers cannot reach you about a return or a mistake." },
    ],
    checklist: ["Shop name, address and phone", "Date and bill number", "Every line has quantity and rate", "Discount shown if given", "Total double-checked"],
  },
  "payment-receipt": {
    mistakes: [
      { title: "No balance on part payments", text: "Without a balance line, nobody remembers what is still due." },
      { title: "Vague purpose", text: "Write what the money is for, such as the first instalment of a named job." },
      { title: "No payment reference", text: "For UPI or transfers, add the reference so the entry can be matched to a statement." },
    ],
    checklist: ["Payer and receiver named", "Amount in figures and words", "Purpose of payment written", "Mode and reference noted", "Balance due stated"],
  },
  "quotation-estimate": {
    mistakes: [
      { title: "No validity period", text: "Material prices change; an open-ended quote becomes a trap." },
      { title: "Scope left unclear", text: "Say what is included and, just as important, what is not." },
      { title: "Treating a quote as a bill", text: "A quotation is an offer; issue an invoice after the work." },
    ],
    checklist: ["Scope listed line by line", "Prices and quantities clear", "Valid-until date set", "Tax treatment stated", "Payment terms written"],
  },
  "purchase-order": {
    mistakes: [
      { title: "No unique PO number", text: "The supplier's invoice cannot be matched to the order." },
      { title: "Vague delivery terms", text: "Say where, by when and who pays for transport." },
      { title: "Missing payment terms", text: "Agree the credit period before the goods ship." },
    ],
    checklist: ["Supplier details correct", "Item, quantity and rate agreed", "Delivery date and place stated", "Payment terms written", "PO number shared with the supplier"],
  },
  "delivery-challan": {
    mistakes: [
      { title: "Leaving out the goods value", text: "Transport rules look at value even when no sale is happening." },
      { title: "Wrong vehicle number", text: "The number should match the vehicle that actually carries the goods." },
      { title: "Using a challan as the final document", text: "A challan does not replace the tax invoice raised on supply." },
    ],
    checklist: ["Reason for movement stated", "Vehicle number checked", "Quantities counted", "Value of goods written", "Copies for sender, transporter and receiver"],
  },
  "rent-receipt": {
    mistakes: [
      { title: "One receipt for many months", text: "Make one receipt per month, each with its own period and date." },
      { title: "Amounts that differ from what was paid", text: "Receipts must match the real payments, which also appear in bank records." },
      { title: "No landlord PAN above the limit", text: "When yearly rent is above ₹1 lakh, employers usually ask for it for HRA." },
    ],
    checklist: ["Month and year of rent", "Property address matches the agreement", "Amount and payment mode", "Landlord name and signature", "PAN where yearly rent is above ₹1 lakh"],
  },
  "salary-slip": {
    mistakes: [
      { title: "Totals that do not add up", text: "Gross minus deductions must equal net pay exactly." },
      { title: "Changing layout every month", text: "A consistent format is easier to compare and verify." },
      { title: "Guessing statutory deductions", text: "Ask an accountant which deductions apply to your employees." },
    ],
    checklist: ["Employee name and designation", "Pay month and working days", "Each earning listed", "Each deduction listed", "Net pay checked"],
  },
  "driver-salary": {
    mistakes: [
      { title: "No signature", text: "A signed receipt is far more convincing than an unsigned one." },
      { title: "Cash with no record", text: "Pay by bank transfer where possible and keep the entry." },
      { title: "Issuing for unpaid months", text: "Only record money that was actually paid." },
    ],
    checklist: ["Driver name and vehicle number", "Salary month", "Amount in figures and words", "Payment mode", "Driver's signature"],
  },
  "fuel-bill": {
    mistakes: [
      { title: "Using it instead of the pump slip", text: "Always keep the original pump receipt; this tool is for tidy records of real purchases." },
      { title: "Adding GST", text: "Petrol and diesel are outside GST, so no CGST or SGST appears." },
      { title: "Rounded quantities", text: "Enter the actual litres and rate; the total follows from them." },
    ],
    checklist: ["Date and vehicle number", "Fuel type and litres", "Rate per litre", "Odometer reading", "Original pump slip kept"],
  },
  "restaurant-bill": {
    mistakes: [
      { title: "No FSSAI number", text: "Food businesses are expected to show it on bills." },
      { title: "Forcing a service charge", text: "Make it optional and say so; consumer authorities have discouraged mandatory charges." },
      { title: "Mixing GST rates", text: "Apply the correct rate to food, packaging and services separately." },
    ],
    checklist: ["Table and order type", "Items with quantity and rate", "GST shown if registered", "FSSAI number printed", "Bill number in sequence"],
  },
  "hotel-stay-bill": {
    mistakes: [
      { title: "Single lump sum", text: "List the room, meals and extras separately." },
      { title: "Wrong number of nights", text: "Count nights from the check-in and check-out dates." },
      { title: "Missing guest GSTIN", text: "Business guests need it to claim input tax credit." },
    ],
    checklist: ["Guest name and company", "Check-in and check-out dates", "Room and rate per night", "Extras listed", "GST at the correct slab"],
  },
  "cab-trip-receipt": {
    mistakes: [
      { title: "Estimated routes", text: "Write the real pickup and drop locations." },
      { title: "Bundling tolls", text: "Show tolls and parking as their own lines." },
      { title: "No trip date", text: "Reimbursement teams reject receipts without a date." },
    ],
    checklist: ["Trip date", "Pickup and drop", "Distance travelled", "Fare, toll and extras", "Vehicle and driver details"],
  },
  "wifi-internet-bill": {
    mistakes: [
      { title: "No billing period", text: "The customer should know exactly which dates they are paying for." },
      { title: "Plan not named", text: "Write the plan name and speed on every bill." },
      { title: "No due date", text: "Without one, payments drift." },
    ],
    checklist: ["Account number", "Plan and speed", "Billing cycle dates", "Charges listed", "Due date and UPI QR"],
  },
  "medical-pharmacy-bill": {
    mistakes: [
      { title: "Selling above MRP", text: "Medicines must not be sold above the printed MRP." },
      { title: "Missing drug licence number", text: "It should appear on the bill." },
      { title: "No doctor details", text: "Record the prescribing doctor for prescription medicines." },
    ],
    checklist: ["Drug licence number", "Doctor name and registration number", "Medicine, quantity and MRP", "Batch and expiry in your own records", "Patient name"],
  },
  "electrician-bill": {
    mistakes: [
      { title: "No ratings on materials", text: "Write MCB ratings and wire sizes so a cheap substitute can be spotted." },
      { title: "Labour mixed with materials", text: "Keep them in separate groups." },
      { title: "Warranty not written", text: "State your workmanship warranty and the manufacturer's separately." },
    ],
    checklist: ["Site address", "Materials with size and rating", "Labour lines", "Warranty period", "Total and payment terms"],
  },
  "plumber-bill": {
    mistakes: [
      { title: "No pipe sizes or brands", text: "Say what was fitted; prices vary a lot." },
      { title: "Hidden visit charge", text: "Show it as a line, or write that it was waived." },
      { title: "No warranty note", text: "Say how long you cover joints and fittings." },
    ],
    checklist: ["Site address", "Fittings with sizes", "Labour line", "Visit charge shown or waived", "Warranty period"],
  },
  "mechanic-bill": {
    mistakes: [
      { title: "Missing registration number", text: "A bill without it could belong to any vehicle." },
      { title: "No odometer reading", text: "It proves the service history later." },
      { title: "Unclear warranty", text: "Separate your workmanship warranty from the parts warranty." },
    ],
    checklist: ["Vehicle number and model", "Odometer reading", "Parts and labour separate", "Next service due", "Warranty terms"],
  },
  "ac-repair-bill": {
    mistakes: [
      { title: "Generic repair charges", text: "Name each replaced part instead of writing repair charges." },
      { title: "Unclear gas refill", text: "State the refrigerant type and whether it was a top-up or a full refill." },
      { title: "No unit identification", text: "Write the make, type and capacity of the AC serviced." },
    ],
    checklist: ["AC make, type and capacity", "Parts and gas listed", "Labour lines", "Warranty on gas and parts", "Technician name"],
  },
  "cleaning-bill": {
    mistakes: [
      { title: "No size of space", text: "Write the area or BHK; it explains the price." },
      { title: "Unclear materials charge", text: "Show chemicals separately, or say the price includes them." },
      { title: "No re-clean policy", text: "A clear guarantee gives customers confidence to pay." },
    ],
    checklist: ["Address and date", "Type of cleaning", "Area cleaned", "Services and materials separate", "Re-clean guarantee"],
  },
  "grocery-bill": {
    mistakes: [
      { title: "Quantity without a unit", text: "Write kg, litre or pieces next to every number." },
      { title: "Selling above MRP", text: "Packaged goods must not be sold above the printed MRP." },
      { title: "No FSSAI number", text: "Food sellers are expected to show it." },
    ],
    checklist: ["Shop name and phone", "Items with unit and rate", "Total checked", "FSSAI number printed", "UPI QR added"],
  },
  "hardware-bill": {
    mistakes: [
      { title: "Short descriptions", text: "Write size, grade and brand so the bill can be checked at the site." },
      { title: "Unclear return policy", text: "State which items, such as cut pipe, cannot be returned." },
      { title: "Missing delivery details", text: "Add the address and vehicle number for goods sent out." },
    ],
    checklist: ["Items with size and unit", "HSN codes if registered", "Delivery address", "Return policy", "Total checked"],
  },
  "salon-bill": {
    mistakes: [
      { title: "Everything in one figure", text: "List each service and product." },
      { title: "No package tracking", text: "Write the package number and sessions left." },
      { title: "No correction policy", text: "Say how long customers have to report a problem." },
    ],
    checklist: ["Services and products separate", "Stylist and date", "Package number if any", "Correction policy", "Payment mode"],
  },
};
