import { X, Download, FileText, CheckCircle } from 'lucide-react';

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

interface ReceiptProps {
  payment: Payment;
  onClose: () => void;
}

export function Receipt({ payment, onClose }: ReceiptProps) {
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
          style={{ backgroundColor: '#38aae1' }}
        >
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">Payment Receipt</h2>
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
                Payment Confirmation
              </h3>
              <p className="text-gray-600">Receipt #{payment.id}</p>
            </div>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#38aae1' }}
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>

          <div
            className="mb-8 p-4 rounded-lg flex items-center gap-3"
            style={{ backgroundColor: '#e8f7fc' }}
          >
            <CheckCircle className="w-6 h-6" style={{ color: '#38aae1' }} />
            <div>
              <p className="font-semibold" style={{ color: '#25476a' }}>
                Payment Completed Successfully
              </p>
              <p className="text-sm text-gray-600">
                This receipt confirms full payment for the course
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: '#25476a' }}>
                LEARNER DETAILS
              </h4>
              <p className="text-lg font-semibold text-gray-900">{payment.learner}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: '#25476a' }}>
                PAYMENT DATE
              </h4>
              <p className="text-lg text-gray-900">{formatDate(payment.date)}</p>
            </div>
          </div>

          <div className="mb-8 p-4 rounded-lg border-2 border-gray-200">
            <h4 className="text-sm font-semibold mb-3" style={{ color: '#25476a' }}>
              PAID BY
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

          <div className="bg-white p-6 rounded-lg border-2" style={{ borderColor: '#38aae1' }}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold" style={{ color: '#25476a' }}>
                Total Amount Paid
              </span>
              <span className="text-3xl font-bold" style={{ color: '#38aae1' }}>
                {formatCurrency(payment.amount)}
              </span>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm" style={{ color: '#38aae1' }}>
                <CheckCircle className="w-4 h-4" />
                <span className="font-medium">Payment completed in full</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Thank you for your payment. This receipt has been generated on{' '}
              {formatDate(new Date().toISOString())}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
