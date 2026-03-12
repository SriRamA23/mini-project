-- Create commitments table for tracking peer-to-peer financial commitments
CREATE TABLE IF NOT EXISTS commitments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creditor_phone TEXT NOT NULL,
  debtor_phone TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  reason TEXT NOT NULL,
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'overdue', 'settled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on phone numbers for faster queries
CREATE INDEX IF NOT EXISTS idx_commitments_creditor_phone ON commitments(creditor_phone);
CREATE INDEX IF NOT EXISTS idx_commitments_debtor_phone ON commitments(debtor_phone);
CREATE INDEX IF NOT EXISTS idx_commitments_status ON commitments(status);

-- Insert sample data for testing
INSERT INTO commitments (creditor_phone, debtor_phone, amount, reason, due_date, status) VALUES
  ('+1234567890', '+0987654321', 500.00, 'Dinner and movie', '2026-04-15', 'pending'),
  ('+1111111111', '+2222222222', 250.00, 'Concert tickets', '2026-03-25', 'active'),
  ('+3333333333', '+4444444444', 1000.00, 'Laptop repair', '2026-02-28', 'overdue'),
  ('+5555555555', '+6666666666', 150.00, 'Gas station payment', '2026-01-10', 'settled'),
  ('+1234567890', '+7777777777', 350.00, 'Restaurant bill split', '2026-04-20', 'pending'),
  ('+8888888888', '+9999999999', 800.00, 'Weekend trip expenses', '2026-03-30', 'active');
