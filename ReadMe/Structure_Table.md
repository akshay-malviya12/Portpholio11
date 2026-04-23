# Signup/Login users (Core Identity) :- 

 CREATE TABLE users (
    id              BIGSERIAL PRIMARY KEY,

    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    password_hash   TEXT NOT NULL,

    role            VARCHAR(20) NOT NULL 
                    CHECK (role IN ('user', 'admin')),

    status          VARCHAR(30) NOT NULL DEFAULT 'registered'
                    CHECK (status IN (
                        'registered',
                        'email_pending',
                        'active',
                        'inactive',
                        'blocked'
                    )),

    email_verified  BOOLEAN DEFAULT FALSE,

    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);


# email_verifications (Security + Clean) :- 
CREATE TABLE email_verifications (
    id                  BIGSERIAL PRIMARY KEY,

    user_id             BIGINT REFERENCES users(id) ON DELETE CASCADE,
    verification_token  TEXT UNIQUE NOT NULL,

    expires_at          TIMESTAMP NOT NULL,
    verified_at         TIMESTAMP,

    created_at          TIMESTAMP DEFAULT NOW()
);

# user_sessions (Online / Offline Tracking) :-
CREATE TABLE user_sessions (
    id              BIGSERIAL PRIMARY KEY,

    user_id         BIGINT REFERENCES users(id) ON DELETE CASCADE,

    is_online       BOOLEAN DEFAULT FALSE,
    last_seen       TIMESTAMP,

    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

# User Proile
CREATE TABLE user_profiles (
    id              BIGSERIAL PRIMARY KEY,

    user_id         BIGINT UNIQUE REFERENCES users(id) ON DELETE CASCADE,

    avatar_url      TEXT,
    avatar_public_id TEXT,   -- cloudinary / s3 key

    phone_number    VARCHAR(20),
    gender          VARCHAR(10),
    date_of_birth   DATE,

    bio             TEXT,
    Password_update 
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

Upload Avatar
UPLOAD image to S3 / Cloudinary
GET image_url, public_id

UPDATE user_profiles
SET avatar_url = image_url,
    avatar_public_id = public_id

🔹 Replace Avatar
DELETE old image using avatar_public_id
UPLOAD new image
UPDATE profile
# #############################################################################
# npm install @tanstack/react-table
# npm install @mui/x-data-grid