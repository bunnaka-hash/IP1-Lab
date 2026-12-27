# Week 11 – Answers

## 1. 401 vs 403

A request to `POST /events` without a valid token returns 401. A student with a valid token who tries to create an event receives 403. The difference is that 401 means authentication failed, while 403 means the user is authenticated but does not have permission.

## 2. Password hashing

The attacker cannot directly recover Dara's password because Argon2 is a one-way password hashing algorithm. It is also designed to make password guessing expensive. If we used SHA-256 without a salt, attackers could guess passwords much faster and use precomputed hashes.

## 3. JWT modification

The `this.jwt.verifyAsync(token)` line in `jwt-auth.guard.ts` refuses the modified token. Changing the role changes the JWT payload and makes the original signature invalid. Without the JWT secret, the student cannot create a valid signature.

## 4. API role verification

The Vue router guard only protects navigation in the frontend. A student can still send requests directly to the API using another tool. Therefore, the backend must independently verify the user's role.

## 5. LocalStorage and XSS

An XSS attack can read the token from localStorage and steal it. The attacker can then use the token to make requests as the user. An HttpOnly cookie prevents JavaScript from directly reading the token, although other protections are still necessary.