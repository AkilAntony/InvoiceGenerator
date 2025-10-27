interface InvoiceSummaryProps {
  total: number;
  discount: number;
  grandTotal: number;
}

export default function InvoiceSummary({
  grandTotal,
  discount,
  total,
}: InvoiceSummaryProps) {
  return (
    <div className="px-8 py-8 mt-4 ">
      <div className="flex justify-end  ">
        <div className="w-full md:w-80 border rounded p-3">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="text-slate-600 font-medium">Total</span>
              <span className="text-slate-900 font-semibold">
                ₹{total.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="text-slate-600 font-medium">Discount</span>
              <span className="text-slate-900 font-semibold">
                ₹{discount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-4 bg-blue-50 px-4 py-4 rounded-lg">
              <span className="text-slate-900 font-bold text-lg">
                Grand Total
              </span>
              <span className="text-blue-600 font-bold text-2xl">
                ₹{grandTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <button className="w-full mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
