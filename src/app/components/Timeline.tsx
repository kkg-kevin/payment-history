import { CheckCircle, Clock, Eye } from 'lucide-react';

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

interface TimelineProps {
  payments: Payment[];
  onViewInvoice: (payment: Payment) => void;
}

export function Timeline({ payments, onViewInvoice }: TimelineProps) {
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

  const sortedPayments = [...payments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="relative">
      <div className="absolute left-8 top-0 bottom-0 w-0.5" style={{ backgroundColor: '#25476a' }}></div>

      <div className="space-y-8">
        {sortedPayments.map((payment, index) => (
          <div key={payment.id} className="relative flex gap-6 items-start">
            <div
              className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 border-white shadow-lg"
              style={{
                backgroundColor: payment.paymentStatus === 'Full' ? '#38aae1' : '#feb139',
              }}
            >
              {payment.paymentStatus === 'Full' ? (
                <CheckCircle className="w-8 h-8 text-white" />
              ) : (
                <Clock className="w-8 h-8 text-white" />
              )}
            </div>

            <div className="flex-1 bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: '#25476a' }}>
                    {payment.learner}
                  </h3>
                  <p className="text-sm text-gray-500">{formatDate(payment.date)}</p>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{
                    backgroundColor: payment.paymentStatus === 'Full' ? '#38aae1' : '#feb139',
                  }}
                >
                  {payment.paymentStatus}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Purpose</p>
                  <p className="font-medium text-gray-900">{payment.purpose}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Method</p>
                  <p className="font-medium text-gray-900">{payment.modeOfPayment}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Paid By</p>
                  <p className="font-medium text-gray-900">{payment.payerName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="font-medium text-gray-900">{payment.payerContact}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div>
                  <p className="text-sm text-gray-600">Amount Paid</p>
                  <p className="text-2xl font-bold" style={{ color: '#feb139' }}>
                    {formatCurrency(payment.amount)}
                  </p>
                  {payment.paymentStatus === 'Partial' && (
                    <>
                      <p className="text-sm text-gray-600 mt-1">
                        Balance: <span className="font-semibold">{formatCurrency(payment.balance)}</span>
                      </p>
                      {payment.dueDate && (
                        <p className="text-sm mt-1" style={{ color: '#feb139' }}>
                          Due Date: <span className="font-semibold">{formatDate(payment.dueDate)}</span>
                        </p>
                      )}
                    </>
                  )}
                </div>
                <button
                  onClick={() => onViewInvoice(payment)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90 hover:shadow-md"
                  style={{ backgroundColor: '#38aae1' }}
                >
                  <Eye className="w-4 h-4" />
                  {payment.paymentStatus === 'Full' ? 'View Receipt' : 'View Invoice'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
