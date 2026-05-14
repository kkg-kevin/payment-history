import { useState, useMemo, useEffect, useRef } from "react";
import { Eye, List, Clock, Filter } from "lucide-react";
import { Timeline } from './Timeline';
import { Receipt } from './Receipt';
import { Invoice } from './Invoice';

interface Payment {
  id: string;
  learner: string;
  payerName: string;
  payerContact: string;
  date: string;
  amount: number;
  purpose: string;
  modeOfPayment: string;
  paymentStatus: "Full" | "Partial";
  totalAmount: number;
  balance: number;
  dueDate?: string;
}

const mockPayments: Payment[] = [
  {
    id: "INV-001",
    learner: "Leonella Thutu",
    payerName: "Grace Thutu",
    payerContact: "+254 712 345 678",
    date: "2026-05-10",
    amount: 15000,
    purpose: "Story development",
    modeOfPayment: "MPESA",
    paymentStatus: "Full",
    totalAmount: 15000,
    balance: 0,
  },
  {
    id: "INV-002",
    learner: "Isabella Mbugua",
    payerName: "James Mbugua",
    payerContact: "+254 723 456 789",
    date: "2026-05-08",
    amount: 10000,
    purpose: "Animation",
    modeOfPayment: "Card",
    paymentStatus: "Partial",
    totalAmount: 18500,
    balance: 8500,
    dueDate: "2026-06-08",
  },
  {
    id: "INV-003",
    learner: "Jayson Mwangi",
    payerName: "Catherine Mwangi",
    payerContact: "+254 734 567 890",
    date: "2026-04-15",
    amount: 6000,
    purpose: "Simple robotics",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Partial",
    totalAmount: 12000,
    balance: 6000,
    dueDate: "2026-05-15",
  },
  {
    id: "INV-004",
    learner: "Nancy Wanjiku",
    payerName: "Peter Kamau",
    payerContact: "+254 745 678 901",
    date: "2026-05-05",
    amount: 20000,
    purpose: "Game design",
    modeOfPayment: "MPESA",
    paymentStatus: "Full",
    totalAmount: 20000,
    balance: 0,
  },
  {
    id: "INV-005",
    learner: "Neema Odhiambo",
    payerName: "Rose Odhiambo",
    payerContact: "+254 756 789 012",
    date: "2026-03-22",
    amount: 9500,
    purpose: "Code foundation",
    modeOfPayment: "Cash",
    paymentStatus: "Full",
    totalAmount: 9500,
    balance: 0,
  },
  {
    id: "INV-006",
    learner: "Bradley Munene",
    payerName: "Samuel Munene",
    payerContact: "+254 767 890 123",
    date: "2026-05-12",
    amount: 8000,
    purpose: "Robotics with Quarky",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Partial",
    totalAmount: 16000,
    balance: 8000,
    dueDate: "2026-06-12",
  },
  {
    id: "INV-007",
    learner: "Nayla Mwangi",
    payerName: "Alice Mwangi",
    payerContact: "+254 778 901 234",
    date: "2026-02-18",
    amount: 9000,
    purpose: "Introduction to coding",
    modeOfPayment: "Cash",
    paymentStatus: "Full",
    totalAmount: 9000,
    balance: 0,
  },
  {
    id: "INV-008",
    learner: "Peter Mbugua",
    payerName: "Margaret Mbugua",
    payerContact: "+254 789 012 345",
    date: "2026-04-28",
    amount: 7000,
    purpose: "Programming in Python",
    modeOfPayment: "Card",
    paymentStatus: "Partial",
    totalAmount: 14500,
    balance: 7500,
    dueDate: "2026-05-28",
  },
  {
    id: "INV-009",
    learner: "Natasha Kinuthia",
    payerName: "John Kinuthia",
    payerContact: "+254 790 123 456",
    date: "2026-03-10",
    amount: 11000,
    purpose: "Animation",
    modeOfPayment: "MPESA",
    paymentStatus: "Full",
    totalAmount: 11000,
    balance: 0,
  },
  {
    id: "INV-010",
    learner: "Author Gatimu",
    payerName: "Helen Gatimu",
    payerContact: "+254 701 234 567",
    date: "2026-05-01",
    amount: 17500,
    purpose: "Game design",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Full",
    totalAmount: 17500,
    balance: 0,
  },
  {
    id: "INV-011",
    learner: "Leonella Thutu",
    payerName: "Grace Thutu",
    payerContact: "+254 712 345 678",
    date: "2026-04-20",
    amount: 5000,
    purpose: "Animation",
    modeOfPayment: "MPESA",
    paymentStatus: "Partial",
    totalAmount: 13000,
    balance: 8000,
    dueDate: "2026-05-20",
  },
  {
    id: "INV-012",
    learner: "Isabella Mbugua",
    payerName: "James Mbugua",
    payerContact: "+254 723 456 789",
    date: "2026-03-15",
    amount: 12500,
    purpose: "Robotics with Quarky",
    modeOfPayment: "Card",
    paymentStatus: "Full",
    totalAmount: 12500,
    balance: 0,
  },
  {
    id: "INV-013",
    learner: "Kevin Kariuki",
    payerName: "Daniel Kariuki",
    payerContact: "+254 713 345 678",
    date: "2026-05-11",
    amount: 10000,
    purpose: "Programming in Python",
    modeOfPayment: "MPESA",
    paymentStatus: "Partial",
    totalAmount: 19000,
    balance: 9000,
    dueDate: "2026-06-11",
  },
  {
    id: "INV-014",
    learner: "Amara Njoroge",
    payerName: "Susan Njoroge",
    payerContact: "+254 724 456 789",
    date: "2026-04-30",
    amount: 14000,
    purpose: "Code foundation",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Full",
    totalAmount: 14000,
    balance: 0,
  },
  {
    id: "INV-015",
    learner: "Brian Kamau",
    payerName: "Patrick Kamau",
    payerContact: "+254 735 567 890",
    date: "2026-05-09",
    amount: 18000,
    purpose: "Story development",
    modeOfPayment: "Card",
    paymentStatus: "Full",
    totalAmount: 18000,
    balance: 0,
  },
  {
    id: "INV-016",
    learner: "Jayson Mwangi",
    payerName: "Catherine Mwangi",
    payerContact: "+254 734 567 890",
    date: "2026-05-03",
    amount: 7500,
    purpose: "Introduction to coding",
    modeOfPayment: "Cash",
    paymentStatus: "Partial",
    totalAmount: 15000,
    balance: 7500,
    dueDate: "2026-06-03",
  },
  {
    id: "INV-017",
    learner: "Zara Wambui",
    payerName: "Joseph Wambui",
    payerContact: "+254 746 678 901",
    date: "2026-04-18",
    amount: 16500,
    purpose: "Game design",
    modeOfPayment: "MPESA",
    paymentStatus: "Full",
    totalAmount: 16500,
    balance: 0,
  },
  {
    id: "INV-018",
    learner: "Bradley Munene",
    payerName: "Samuel Munene",
    payerContact: "+254 767 890 123",
    date: "2026-03-28",
    amount: 11500,
    purpose: "Animation",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Full",
    totalAmount: 11500,
    balance: 0,
  },
  {
    id: "INV-019",
    learner: "Faith Akinyi",
    payerName: "Mary Akinyi",
    payerContact: "+254 757 789 012",
    date: "2026-05-07",
    amount: 6500,
    purpose: "Simple robotics",
    modeOfPayment: "Card",
    paymentStatus: "Partial",
    totalAmount: 13000,
    balance: 6500,
    dueDate: "2026-06-07",
  },
  {
    id: "INV-020",
    learner: "Ryan Otieno",
    payerName: "David Otieno",
    payerContact: "+254 768 890 123",
    date: "2026-04-25",
    amount: 9000,
    purpose: "Introduction to coding",
    modeOfPayment: "MPESA",
    paymentStatus: "Full",
    totalAmount: 9000,
    balance: 0,
  },
  {
    id: "INV-021",
    learner: "Nancy Wanjiku",
    payerName: "Peter Kamau",
    payerContact: "+254 745 678 901",
    date: "2026-03-12",
    amount: 8000,
    purpose: "Programming in Python",
    modeOfPayment: "Cash",
    paymentStatus: "Partial",
    totalAmount: 16000,
    balance: 8000,
    dueDate: "2026-04-12",
  },
  {
    id: "INV-022",
    learner: "Ethan Maina",
    payerName: "Lucy Maina",
    payerContact: "+254 779 901 234",
    date: "2026-05-06",
    amount: 19500,
    purpose: "Robotics with Quarky",
    modeOfPayment: "Bank Transfer",
    paymentStatus: "Full",
    totalAmount: 19500,
    balance: 0,
  },
  {
    id: "INV-023",
    learner: "Natasha Kinuthia",
    payerName: "John Kinuthia",
    payerContact: "+254 790 123 456",
    date: "2026-04-10",
    amount: 7000,
    purpose: "Code foundation",
    modeOfPayment: "MPESA",
    paymentStatus: "Partial",
    totalAmount: 14000,
    balance: 7000,
    dueDate: "2026-05-10",
  },
  {
    id: "INV-024",
    learner: "Lucas Omondi",
    payerName: "Elizabeth Omondi",
    payerContact: "+254 702 345 678",
    date: "2026-05-04",
    amount: 15500,
    purpose: "Story development",
    modeOfPayment: "Card",
    paymentStatus: "Full",
    totalAmount: 15500,
    balance: 0,
  },
  {
    id: "INV-025",
    learner: "Neema Odhiambo",
    payerName: "Rose Odhiambo",
    payerContact: "+254 756 789 012",
    date: "2026-04-22",
    amount: 5500,
    purpose: "Game design",
    modeOfPayment: "Cash",
    paymentStatus: "Partial",
    totalAmount: 11000,
    balance: 5500,
    dueDate: "2026-05-22",
  },
];

export function PaymentHistory() {
  const [selectedPayment, setSelectedPayment] =
    useState<Payment | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'timeline'>('table');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [searchName, setSearchName] = useState('');
  const [selectedPaymentModes, setSelectedPaymentModes] = useState<string[]>([]);
  const [selectedPaymentStatuses, setSelectedPaymentStatuses] = useState<string[]>([]);
  const filterPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterPanelRef.current && !filterPanelRef.current.contains(event.target as Node)) {
        setShowFilterPanel(false);
      }
    };

    if (showFilterPanel) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showFilterPanel]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return `KSh ${amount.toLocaleString("en-KE")}`;
  };

  const filteredPayments = useMemo(() => {
    return mockPayments.filter(payment => {
      const matchesName = searchName === '' || payment.learner.toLowerCase().includes(searchName.toLowerCase());
      const matchesMode = selectedPaymentModes.length === 0 || selectedPaymentModes.includes(payment.modeOfPayment);
      const matchesStatus = selectedPaymentStatuses.length === 0 || selectedPaymentStatuses.includes(payment.paymentStatus);

      return matchesName && matchesMode && matchesStatus;
    });
  }, [searchName, selectedPaymentModes, selectedPaymentStatuses]);

  const uniquePaymentModes = Array.from(new Set(mockPayments.map(p => p.modeOfPayment)));
  const paymentStatuses = ['Full', 'Partial'];

  const togglePaymentMode = (mode: string) => {
    setSelectedPaymentModes(prev =>
      prev.includes(mode) ? prev.filter(m => m !== mode) : [...prev, mode]
    );
  };

  const togglePaymentStatus = (status: string) => {
    setSelectedPaymentStatuses(prev =>
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const selectAllModes = () => {
    setSelectedPaymentModes(uniquePaymentModes);
  };

  const selectAllStatuses = () => {
    setSelectedPaymentStatuses(paymentStatuses);
  };

  const clearAllFilters = () => {
    setSearchName('');
    setSelectedPaymentModes([]);
    setSelectedPaymentStatuses([]);
  };

  const hasActiveFilters = searchName !== '' || selectedPaymentModes.length > 0 || selectedPaymentStatuses.length > 0;

  return (
    <>
      <div
        className="min-h-screen p-8"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1
                  className="text-3xl font-bold mb-2"
                  style={{ color: "#25476a" }}
                >
                  Payment History
                </h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'table' ? 'text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  style={viewMode === 'table' ? { backgroundColor: '#25476a' } : {}}
                >
                  <List className="w-4 h-4" />
                  Table View
                </button>
                <button
                  onClick={() => setViewMode('timeline')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'timeline' ? 'text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  style={viewMode === 'timeline' ? { backgroundColor: '#25476a' } : {}}
                >
                  <Clock className="w-4 h-4" />
                  Timeline View
                </button>

                <div className="relative" ref={filterPanelRef}>
                  <button
                    onClick={() => setShowFilterPanel(!showFilterPanel)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border-2 transition-all hover:shadow-md"
                    style={{
                      borderColor: "#38aae1",
                      color: "#38aae1",
                      backgroundColor: hasActiveFilters ? "#e8f7fc" : "#ffffff"
                    }}
                  >
                    <Filter className="w-4 h-4" />
                    Payment Filter
                    {hasActiveFilters && (
                      <span className="ml-1 px-2 py-0.5 rounded-full text-xs text-white" style={{ backgroundColor: "#38aae1" }}>
                        {(searchName ? 1 : 0) + selectedPaymentModes.length + selectedPaymentStatuses.length}
                      </span>
                    )}
                  </button>

                  {showFilterPanel && (
                    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border-2 z-50" style={{ borderColor: "#38aae1" }}>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold" style={{ color: "#25476a" }}>
                            Filters
                          </h3>
                          {hasActiveFilters && (
                            <button
                              onClick={clearAllFilters}
                              className="text-xs font-medium hover:underline"
                              style={{ color: "#feb139" }}
                            >
                              Clear All
                            </button>
                          )}
                        </div>

                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Search by Name
                            </label>
                            <input
                              type="text"
                              placeholder="Enter learner name..."
                              value={searchName}
                              onChange={(e) => setSearchName(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                              style={{ focusRing: "#38aae1" }}
                            />
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <label className="block text-sm font-medium text-gray-700">
                                Mode of Payment
                              </label>
                              <button
                                onClick={selectAllModes}
                                className="text-xs font-medium hover:underline"
                                style={{ color: "#38aae1" }}
                              >
                                Select All
                              </button>
                            </div>
                            <div className="space-y-2">
                              {uniquePaymentModes.map(mode => (
                                <label key={mode} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                                  <input
                                    type="checkbox"
                                    checked={selectedPaymentModes.includes(mode)}
                                    onChange={() => togglePaymentMode(mode)}
                                    className="w-4 h-4 rounded border-gray-300"
                                    style={{ accentColor: "#38aae1" }}
                                  />
                                  <span className="text-sm text-gray-700">{mode}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <label className="block text-sm font-medium text-gray-700">
                                Payment Status
                              </label>
                              <button
                                onClick={selectAllStatuses}
                                className="text-xs font-medium hover:underline"
                                style={{ color: "#38aae1" }}
                              >
                                Select All
                              </button>
                            </div>
                            <div className="space-y-2">
                              {paymentStatuses.map(status => (
                                <label key={status} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                                  <input
                                    type="checkbox"
                                    checked={selectedPaymentStatuses.includes(status)}
                                    onChange={() => togglePaymentStatus(status)}
                                    className="w-4 h-4 rounded border-gray-300"
                                    style={{ accentColor: "#38aae1" }}
                                  />
                                  <span className="text-sm text-gray-700">{status} Payment</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>

                        {hasActiveFilters && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-600">
                              Showing {filteredPayments.length} of {mockPayments.length} payments
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                <thead style={{ backgroundColor: "#25476a" }}>
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Learner
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Purpose
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Mode of Payment
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <p className="text-gray-500 text-lg">No payments found matching your filters</p>
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((payment, index) => (
                    <tr
                      key={payment.id}
                      className="hover:bg-gray-50 transition-colors"
                      style={{
                        backgroundColor:
                          index % 2 === 0
                            ? "#ffffff"
                            : "#f8f9fa",
                      }}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {payment.learner}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDate(payment.date)}
                      </td>
                      <td
                        className="px-6 py-4 text-sm font-semibold"
                        style={{ color: "#feb139" }}
                      >
                        {formatCurrency(payment.amount)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {payment.purpose}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {payment.modeOfPayment}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            setSelectedPayment(payment)
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90 hover:shadow-md"
                          style={{ backgroundColor: "#38aae1" }}
                        >
                          <Eye className="w-4 h-4" />
                          {payment.paymentStatus === 'Full' ? 'View Receipt' : 'View Invoice'}
                        </button>
                      </td>
                    </tr>
                  ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          ) : (
            filteredPayments.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg">No payments found matching your filters</p>
              </div>
            ) : (
              <Timeline payments={filteredPayments} onViewInvoice={setSelectedPayment} />
            )
          )}
        </div>
      </div>

      {selectedPayment && (
        selectedPayment.paymentStatus === 'Full' ? (
          <Receipt payment={selectedPayment} onClose={() => setSelectedPayment(null)} />
        ) : (
          <Invoice payment={selectedPayment} onClose={() => setSelectedPayment(null)} />
        )
      )}
    </>
  );
}