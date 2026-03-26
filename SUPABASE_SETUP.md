# Supabase Setup & SQL Queries

## 1. CREATE CONTACTS TABLE

```sql
CREATE TABLE contacts (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Create index for faster queries
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_submitted_at ON contacts(submitted_at);
```

## 2. CREATE INQUIRIES TABLE

```sql
CREATE TABLE inquiries (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_price DECIMAL(10, 2) NOT NULL,
  quantity INTEGER NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  message TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Create index for faster queries
CREATE INDEX idx_inquiries_email ON inquiries(email);
CREATE INDEX idx_inquiries_product ON inquiries(product_name);
CREATE INDEX idx_inquiries_submitted_at ON inquiries(submitted_at);
```

## 3. Supabase Project Setup

1. **Create a Supabase Project** at https://supabase.com
2. **Get Credentials**:
   - Go to Project Settings → API
   - Copy `Project URL` and `anon key`

3. **Add to .env file**:
```
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

4. **Create Tables**:
   - Go to SQL Editor in Supabase
   - Copy and run the CREATE TABLE queries above

## 4. Row Level Security (RLS) - Optional but Recommended

Enable RLS for security:

```sql
-- Enable RLS on contacts table
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert, but only admins can read
CREATE POLICY "Allow insert for all users" ON contacts
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow select for authenticated users only" ON contacts
  FOR SELECT USING (auth.role() = 'authenticated');
```

```sql
-- Enable RLS on inquiries table
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert
CREATE POLICY "Allow insert for all users" ON inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow select for authenticated users only" ON inquiries
  FOR SELECT USING (auth.role() = 'authenticated');
```

## 5. Query Examples

### Get all contacts (with admin authentication)
```javascript
import { getContacts } from '@/services/supabaseService'

const result = await getContacts()
if (result.success) {
  console.log(result.data) // Array of contacts
}
```

### Get all inquiries (with admin authentication)
```javascript
import { getInquiries } from '@/services/supabaseService'

const result = await getInquiries()
if (result.success) {
  console.log(result.data) // Array of inquiries
}
```

### Advanced: Filter inquiries by product
```sql
SELECT * FROM inquiries 
WHERE product_name = 'Premium Headphones' 
ORDER BY submitted_at DESC
LIMIT 10;
```

### Advanced: Get inquiries grouped by product
```sql
SELECT 
  product_name, 
  COUNT(*) as inquiry_count,
  SUM(quantity) as total_quantity,
  SUM(total_price) as total_value
FROM inquiries
GROUP BY product_name
ORDER BY total_value DESC;
```

### Advanced: Export contact/inquiry data (CSV)
In Supabase Dashboard:
1. Go to your table (contacts or inquiries)
2. Click "↓" button in top-right
3. Select "Download as CSV"

## 6. Testing the Integration

### Test Contact Form:
1. Go to http://localhost:5173/contact
2. Fill the form and submit
3. Check Supabase: Table Inspector → contacts table
4. You should see your submission

### Test Inquiry Form:
1. Go to http://localhost:5173/
2. Click "Shop Now" or "Add to Cart"
3. Fill the inquiry form and submit
4. Check Supabase: Table Inspector → inquiries table
5. You should see your inquiry

## 7. Troubleshooting

**Issue**: Getting CORS errors
- Solution: Make sure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct in .env

**Issue**: Data not saving
- Solution: Check RLS policies allow INSERT for your user role
- Or temporarily disable RLS in table settings to test

**Issue**: Environment variables not loading
- Solution: Restart your dev server after updating .env
- Use `import.meta.env.VITE_` to access variables in Vite

## 8. Next Steps

- Add email notifications when new contacts/inquiries are received
- Create admin dashboard to view and manage submissions
- Add automated responses to inquiries
- Backup data regularly
