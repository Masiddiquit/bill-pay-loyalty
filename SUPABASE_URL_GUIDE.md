# 🔍 FINDING YOUR SUPABASE PROJECT URL

## Where to Find It

From your screenshot, I can see you're already logged into Supabase. Here's exactly where the Project URL is:

### Step 1: Look at the URL in your browser
In the address bar, you have:
```
supabase.com/dashboard/project/lyfcgybwbifqocrohl/settings/api-keys/legacy
```

Your **Project ID** is: `lyfcgybwbifqocrohl`

### Step 2: Your Project URL is:
```
https://lyfcgybwbifqocrohl.supabase.co
```

### Step 3: Copy this into .env.local
```
NEXT_PUBLIC_SUPABASE_URL=https://lyfcgybwbifqocrohl.supabase.co
```

---

## Getting the Complete Set of Keys

### For NEXT_PUBLIC_SUPABASE_ANON_KEY:
You're already on the API Keys page! Look for:
- **"anon" / "public"** key section
- Copy the key (looks like: `ey...`)
- This goes into: `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### For SUPABASE_SERVICE_ROLE_KEY:
- On the same API Keys page, look for **"service_role" / "secret"**
- Click "Reveal" to show it
- Copy the key
- This goes into: `SUPABASE_SERVICE_ROLE_KEY`

---

## Summary: Your 3 Environment Variables

```env
# From browser URL (extract project ID)
NEXT_PUBLIC_SUPABASE_URL=https://lyfcgybwbifqocrohl.supabase.co

# From API Keys page - "anon / public" row
NEXT_PUBLIC_SUPABASE_ANON_KEY=ey...

# From API Keys page - "service_role / secret" row (click Reveal)
SUPABASE_SERVICE_ROLE_KEY=...
```

---

## Quick Copy Instructions

1. **Copy Project URL:**
   ```
   https://lyfcgybwbifqocrohl.supabase.co
   ```

2. **For Anon Key:**
   - Look at the page you're viewing
   - Find the row with "anon" and "public"
   - Click Copy button next to it

3. **For Service Role Key:**
   - Find the row with "service_role" and "secret"
   - Click "Reveal" first
   - Then Click Copy button

---

## Next: Add to .env.local

```bash
# Open your project folder:
cd C:\Users\91800\bill-pay-loyalty

# Create .env.local file with:
NEXT_PUBLIC_SUPABASE_URL=https://lyfcgybwbifqocrohl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[paste the anon key here]
SUPABASE_SERVICE_ROLE_KEY=[paste the service role key here]
```

Done! ✅
