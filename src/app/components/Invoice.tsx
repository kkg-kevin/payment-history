import { X, Download, FileText, AlertCircle } from 'lucide-react';

interface Payment {
  id: string;
  learner: string;
  payerName: string;
  payerContact: string;
  date: string;
  amount: number;
  purpose: string;
  modeOfPayment: string;
  paymentStatus: 'Full' | 'Partial';
  totalAmount: number;
  balance: number;
  dueDate?: string;
}

interface InvoiceProps {
  payment: Payment;
  onClose: () => void;
}

export function Invoice({ payment, onClose }: InvoiceProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return `KSh ${amount.toLocaleString('en-KE')}`;
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: '#ffffff' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ backgroundColor: '#25476a' }}
        >
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">Invoice</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8" style={{ backgroundColor: '#ffffff' }}>
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-1" style={{ color: '#25476a' }}>
                Payment Invoice
              </h3>
              <p className="text-gray-600">Invoice #{payment.id}</p>
            </div>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#38aae1' }}
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>

          {payment.paymentStatus === 'Partial' && payment.dueDate && (
            <div
              className="mb-8 p-4 rounded-lg flex items-center gap-3"
              style={{ backgroundColor: '#fff9e6', borderLeft: '4px solid #feb139' }}
            >
              <AlertCircle className="w-6 h-6" style={{ color: '#feb139' }} />
              <div>
                <p className="font-semibold" style={{ color: '#25476a' }}>
                  Partial Payment Received
                </p>
                <p className="text-sm text-gray-600">
                  Balance due by {formatDate(payment.dueDate)}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: '#25476a' }}>
                LEARNER
              </h4>
              <p className="text-lg font-semibold text-gray-900">{payment.learner}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: '#25476a' }}>
                INVOICE DATE
              </h4>
              <p className="text-lg text-gray-900">{formatDate(payment.date)}</p>
            </div>
          </div>

          <div className="mb-8 p-4 rounded-lg border-2" style={{ borderColor: '#25476a' }}>
            <h4 className="text-sm font-semibold mb-3" style={{ color: '#25476a' }}>
              BILL TO
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Name</p>
                <p className="font-medium text-gray-900">{payment.payerName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Contact</p>
                <p className="font-medium text-gray-900">{payment.payerContact}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-b border-gray-200 py-6 mb-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Course</p>
                <p className="font-medium text-gray-900">{payment.purpose}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                <p className="font-medium text-gray-900">{payment.modeOfPayment}</p>
              </div>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#25476a' }}>
              Payment Summary
            </h4>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700">Total Course Fee:</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(payment.totalAmount)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700">Amount Paid:</span>
              <span className="font-semibold" style={{ color: '#38aae1' }}>
                {formatCurrency(payment.amount)}
              </span>
            </div>
            <div className="border-t-2 pt-3 flex justify-between items-center">
              <span className="text-xl font-bold" style={{ color: '#25476a' }}>
                Balance Due:
              </span>
              <span className="text-3xl font-bold" style={{ color: '#feb139' }}>
                {formatCurrency(payment.balance)}
              </span>
            </div>
          </div>

          {payment.dueDate && (
            <div
              className="p-6 rounded-lg border-2"
              style={{ borderColor: '#feb139', backgroundColor: '#ffffff' }}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Payment Due Date</p>
                  <p className="text-xl font-bold" style={{ color: '#25476a' }}>
                    {formatDate(payment.dueDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Amount to Pay</p>
                  <p className="text-2xl font-bold" style={{ color: '#feb139' }}>
                    {formatCurrency(payment.balance)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Please complete the remaining payment by the due date to continue with the course.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
