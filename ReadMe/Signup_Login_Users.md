# Signup

fields :- Name ,Email,Password ,Type(user,admin),Token,TimeStamp,Status(Null,registred,email_panding,active,blocked,inactive),email_verifield(true/false),  IS_Online(Online/Offline),Last_Seen, token_expires_at ,created_at , updated_at .

registered – signup complete (jab user signup form submit karta hai)

email_pending – email verify baaki ❗(jab verification email successfully send ho jaata hai)

active – email verify ho gaya ✅

blocked – admin ne rok diya

delete – verify time (24h/48h) cross ho gaya


if status == 'email_pending'
   → "Please verify your email"

if status == 'delete'
   → "Verification link expired"

if status == 'blocked'
   → "Account blocked by admin"

if status == 'active'
   → Allow login

# ######################################################################
Jab user koi API hit kare → last_seen = NOW()

Frontend pe check:

Last 1–2 min me activity → 🟢 Online

Warna → ⚪ Offline

📌 Example Logic
if (now - last_seen < 2 minutes)
   Online
else
   Offline
# #######################################################################

# 
BEGIN TRANSACTION

INSERT INTO users (
    name, email, password_hash, role, status, email_verified
)
VALUES (
    name,
    email,
    hash(password),
    'user',
    'email_pending',
    false
)

GENERATE token
INSERT INTO email_verifications (
    user_id,
    verification_token,
    expires_at
)
VALUES (
    user_id,
    token,
    NOW() + INTERVAL '24 hours'
)

COMMIT
SEND verification email
# ######################################################################
# Email Verification Flow
IF token NOT FOUND OR expired
   RETURN "Link expired"

UPDATE users
SET status = 'active',
    email_verified = true

UPDATE email_verifications
SET verified_at = NOW()

DELETE other unused tokens

# ####################################################################
IF user.status == 'email_pending'
   RETURN "Verify email first"

IF user.status == 'blocked'
   RETURN "Account blocked"

IF user.status == 'inactive'
   RETURN "Account inactive"

ALLOW LOGIN
UPDATE user_sessions
SET is_online = true,
    last_seen = NOW()
# ##################################################################
Logout / Disconnect
UPDATE user_sessions
SET is_online = false,
    last_seen = NOW()

🎯 ONLINE / OFFLINE DISPLAY LOGIC
IF is_online == true
   SHOW "Online"
ELSE
   SHOW "Last seen X minutes ago"
# ######################################################################
