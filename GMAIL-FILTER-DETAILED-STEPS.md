# Gmail Auto-Reply Filter - Super Detailed Step-by-Step Guide

## ✅ Complete Setup (15 Minutes)

Follow these steps **exactly** and you'll have automatic email replies working!

---

## PART 1: Enable Gmail Templates (3 minutes)

### Step 1: Open Gmail Settings

1. **Open Gmail** in your web browser
2. Look at the **top-right corner**
3. You'll see a **gear icon ⚙️** (Settings)
4. **Click the gear icon ⚙️**
5. A dropdown menu appears
6. **Click "See all settings"** (it's in the dropdown)

**What you should see:** A settings page with tabs at the top

---

### Step 2: Go to Advanced Tab

1. At the top of the settings page, you'll see tabs:
   - General | Labels | Inbox | Filters and Blocked Addresses | **Advanced**
2. **Click the "Advanced" tab**
3. Scroll down the page

**What you should see:** A list of features you can enable/disable

---

### Step 3: Enable Templates

1. Keep scrolling down until you see **"Templates"** section
2. You'll see two options:
   - ⚪ Disable
   - ⚪ Enable
3. **Click the "Enable" radio button** ⚪ → 🔘
4. Scroll all the way to the **bottom** of the page
5. **Click "Save Changes"** button
6. Gmail will reload

**What you should see:** A confirmation message "Your changes have been saved"

✅ **Templates are now enabled!**

---

## PART 2: Create Your Auto-Reply Template (5 minutes)

### Step 4: Start New Email

1. **Click "Compose"** button (top-left corner of Gmail)
2. A new email window appears (usually bottom-right)

**What you should see:** Empty email composition window

---

### Step 5: Write Your Auto-Reply Message

**In the "To" field:** Leave it **EMPTY** (don't add any email)

**In the "Subject" field:** Type this:
```
Thank you for contacting BrightPath Academy
```

**In the message body:** Type this (or customize it):

```
Dear Parent/Guardian,

Thank you for your interest in BrightPath Academy!

We have received your enquiry and our admissions team will review it shortly. We aim to respond within 24-48 hours.

In the meantime, feel free to:
• Visit our website: brightpathacademy.edu.gh
• Call us: +233 30 123 4567
• WhatsApp: +233 30 123 4567
• Visit our campus: East Legon, Accra, Ghana

We look forward to welcoming your child to the BrightPath family!

Best regards,
Admissions Team
BrightPath Academy
East Legon, Accra, Ghana
```

**What you should see:** Email with subject and message filled in

---

### Step 6: Save as Template

1. Look at the **bottom of the compose window**
2. Find the **three dots icon ⋮** (More options)
3. **Click the three dots ⋮**
4. A menu pops up
5. **Click "Templates"**
6. Another submenu appears
7. **Click "Save draft as template"**
8. Click **"Save as new template"**
9. A dialog box appears asking for a name
10. **Type:** `BrightPath Auto-Reply`
11. **Click "Save"** or **"OK"**

**What you should see:** Confirmation that template is saved

---

### Step 7: Close the Compose Window

1. **Click the X** to close the compose window
2. **DO NOT SEND THE EMAIL!** Just close it.

✅ **Template is saved!**

---

## PART 3: Create the Filter (7 minutes)

### Step 8: Open Filter Creation

**Option A - Using Search Box (Easiest):**

1. Look at the **top of Gmail** (the search box)
2. **Click inside the search box**
3. **Type exactly:** `from:submissions@formspree.io`
4. **Press Enter** on your keyboard
5. Gmail will search for emails from Formspree
6. Look to the **right of the search box**
7. You'll see a **small icon that looks like lines/sliders 🎚️**
8. **Click that icon** (Show search options)

**What you should see:** A filter creation box appears

---

**Option B - Using Settings (Alternative):**

1. Click **gear icon ⚙️** → "See all settings"
2. Click **"Filters and Blocked Addresses"** tab
3. Scroll down
4. Click **"Create a new filter"**

---

### Step 9: Set Filter Criteria

You should now see a box titled **"Filter messages like these"**

1. In the **"From"** field, type:
   ```
   submissions@formspree.io
   ```

2. **Leave all other fields empty:**
   - To: (empty)
   - Subject: (empty)
   - Has the words: (empty)
   - Doesn't have: (empty)
   - Size: (leave as is)
   - Date within: (leave as is)

3. At the bottom of this box, you'll see two buttons:
   - "Create filter" (on the right)
   - "Search" (on the left)

4. **Click "Create filter"** (NOT "Search")

**What you should see:** A new page with checkboxes for filter actions

---

### Step 10: Set Filter Actions

You'll now see a page titled **"Create filter"** with many checkboxes.

**Important:** You'll see these options - **ONLY check the ones I tell you!**

☐ Skip the Inbox (Archive it)  
☐ Mark as read  
☐ Star it  
☐ Apply the label: [dropdown]  
☐ Forward it to: [dropdown]  
✅ **Send template** ← **CHECK THIS BOX!**  
☐ Delete it  
☐ Never send it to Spam  
☐ Always mark it as important  
☐ Never mark it as important  
☐ Categorize as: [dropdown]  
☐ Also apply filter to matching conversations  

1. **Find "Send template"** checkbox
2. **Click the checkbox** to check it ✅
3. A **dropdown menu appears** next to it
4. **Click the dropdown**
5. You should see: **"BrightPath Auto-Reply"**
6. **Click "BrightPath Auto-Reply"** to select it

**What you should see:** "Send template: BrightPath Auto-Reply" is now selected

---

### Step 11: Finalize the Filter

1. At the bottom of the page, find the **"Create filter"** button
2. **Click "Create filter"**

**What you should see:** 
- The page closes
- You're back to Gmail
- A confirmation message appears: "Filter created"

✅ **Your auto-reply filter is now active!**

---

## PART 4: Test Your Auto-Reply (5 minutes)

### Step 12: Submit a Test Form

1. **Open your website** (admissions.html or contact.html)
2. **Fill out the form** with:
   - **YOUR OWN EMAIL ADDRESS** (very important!)
   - Fill all other fields
3. **Click "Submit"**
4. Wait for success message

---

### Step 13: Check Your Email

**Wait 2-3 minutes**, then:

1. **Refresh your Gmail inbox**
2. You should receive **2 emails:**

**Email 1 - From Formspree (to YOU):**
```
From: submissions@formspree.io
To: admissions@brightpathacademy.edu.gh
Subject: New Admissions Enquiry - BrightPath Academy
[Contains all the form data]
```

**Email 2 - Auto-Reply (to the submitter - which is also YOU in this test):**
```
From: admissions@brightpathacademy.edu.gh
To: [YOUR EMAIL]
Subject: Thank you for contacting BrightPath Academy
[Contains your template message]
```

**Check your spam folder** if you don't see both emails!

---

### Step 14: Verify It Works

✅ If you received **both emails**, your auto-reply is working!  
✅ Future form submissions will automatically send your template  
✅ You're done! 🎉

❌ If you didn't receive the auto-reply:
- Go to Step 15 (Troubleshooting below)

---

## TROUBLESHOOTING

### Problem 1: "Templates" not showing in Advanced settings

**Solution:**
- You might be using **Gmail Basic HTML** version
- Switch to **Standard view**: Scroll to bottom → "Standard view"
- Try again from Step 1

---

### Problem 2: "Send template" checkbox is greyed out

**Solution:**
- Templates are not enabled yet
- Go back to Part 1, Step 3
- Make sure you clicked "Enable" and "Save Changes"
- Reload Gmail

---

### Problem 3: Template not appearing in dropdown

**Solution:**
- Template wasn't saved properly
- Go back to Part 2, Step 6
- Make sure you clicked "Save as NEW template" (not just "Insert template")
- Try creating the template again

---

### Problem 4: Auto-reply not being sent

**Solution A - Check Filter Exists:**
1. Click gear ⚙️ → "See all settings"
2. Click "Filters and Blocked Addresses" tab
3. Look for your filter with:
   - "From: submissions@formspree.io"
   - "Send template: BrightPath Auto-Reply"
4. If not there, go back to Part 3 and create it again

**Solution B - Check Filter is Correct:**
1. Find your filter (see above)
2. Click "edit" next to it
3. Verify:
   - From field: `submissions@formspree.io`
   - "Send template" is checked
   - Template selected: "BrightPath Auto-Reply"
4. If wrong, delete it and create new one

**Solution C - Test with Real Formspree Email:**
1. Your filter only works for emails FROM Formspree
2. Make sure to test by submitting actual form
3. Can't test by sending regular email

---

### Problem 5: Received notification but no auto-reply

**Possible causes:**

1. **Filter not created properly**
   - Follow Part 3 again carefully
   - Make sure "Send template" checkbox is checked

2. **Template not selected in filter**
   - Edit your filter
   - Make sure template dropdown shows your template

3. **Email sent from wrong address**
   - Filter only triggers for: submissions@formspree.io
   - Check the "From" address in notification email

4. **Gmail needs time**
   - Wait 5 minutes
   - Check spam folder
   - Try another test submission

---

## VERIFY YOUR SETUP

### Check Templates Enabled:
1. Compose new email
2. Click three dots ⋮
3. You should see "Templates" option
4. ✅ If yes, templates are enabled

### Check Template Exists:
1. Compose new email
2. Three dots ⋮ → Templates
3. You should see "BrightPath Auto-Reply"
4. ✅ If yes, template exists

### Check Filter Exists:
1. Settings ⚙️ → See all settings
2. Filters and Blocked Addresses tab
3. You should see filter:
   ```
   Matches: from:(submissions@formspree.io)
   Do this: Send template BrightPath Auto-Reply
   ```
4. ✅ If yes, filter is created

---

## COMMON MISTAKES TO AVOID

❌ **DON'T** send the test email in Part 2 - Just save as template and close  
❌ **DON'T** fill in the "To" field when creating template  
❌ **DON'T** click "Search" instead of "Create filter"  
❌ **DON'T** forget to check "Send template" checkbox  
❌ **DON'T** forget to select the template from dropdown  
❌ **DON'T** test by sending yourself a regular email - must submit actual form  
❌ **DON'T** use a different email than submissions@formspree.io in filter  

✅ **DO** follow each step exactly  
✅ **DO** save template before creating filter  
✅ **DO** test by submitting actual form on your website  
✅ **DO** check spam folder  
✅ **DO** wait a few minutes for auto-reply  

---

## QUICK CHECKLIST

Before you start, prepare:
- [ ] Gmail account open
- [ ] Your website deployed (or test locally)
- [ ] 15 minutes of time
- [ ] Patience!

Part 1 - Enable Templates:
- [ ] Opened Gmail settings
- [ ] Clicked Advanced tab
- [ ] Enabled Templates
- [ ] Clicked Save Changes

Part 2 - Create Template:
- [ ] Clicked Compose
- [ ] Wrote auto-reply message
- [ ] Three dots ⋮ → Templates → Save as new template
- [ ] Named it "BrightPath Auto-Reply"
- [ ] Closed compose window (didn't send)

Part 3 - Create Filter:
- [ ] Typed: from:submissions@formspree.io in search
- [ ] Clicked filter icon 🎚️
- [ ] Clicked "Create filter"
- [ ] Checked "Send template" ✅
- [ ] Selected "BrightPath Auto-Reply" from dropdown
- [ ] Clicked "Create filter" button

Part 4 - Test:
- [ ] Submitted form with YOUR email
- [ ] Waited 2-3 minutes
- [ ] Received Formspree notification
- [ ] Received auto-reply
- [ ] Checked spam folder

---

## YOU'RE DONE!

If you received both emails in your test, congratulations! 🎉

Your auto-reply is now working automatically for all form submissions!

**What happens now:**
1. Someone submits your form
2. You get notification from Formspree
3. Gmail automatically sends your template to them
4. They get instant confirmation
5. You reply manually with details later

All FREE! No monthly fees! 💯

---

## NEED MORE HELP?

**Still having issues?**

Take a screenshot of:
1. Your Gmail filter settings page
2. The error message (if any)
3. The email from Formspree

And describe what's not working.

**Gmail Help:**
- https://support.google.com/mail/answer/6579

**Remember:** You can always reply manually to form submissions. The auto-reply is just a nice-to-have bonus!

---

**Last Updated:** July 15, 2026  
**Estimated Time:** 15 minutes  
**Difficulty:** Easy (if you follow step-by-step)  
**Cost:** FREE  
**Result:** Professional auto-replies! 🚀
