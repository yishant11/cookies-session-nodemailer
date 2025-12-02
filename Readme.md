Cookies

Cookies are small pieces of data that a server sends to the client. The browser stores them and automatically sends them back to the server with each request.
They are commonly used to store user information in the browser and can also be used to track user activity.

✔️ Setting & Getting Cookies in Node.js

You can use packages like cookie-parser to easily set and retrieve cookies in an Express application.

🔐 Sessions

A session is a method of storing user data on the server, allowing that data to persist across multiple pages or requests.

✔️ Why Sessions Are Used

More secure than cookies.

Session data stays on the server side, so it cannot be accessed or modified by the client.

Only a session ID is stored in the browser, reducing the risk of data theft.

📧 Sending Email in Node.js (Nodemailer)

Nodemailer is a popular Node.js module used to send emails programmatically.

✔️ How It Works

A transporter is created to handle the email service.

mailOptions defines the recipient, subject, and content of the email.

transporter.sendMail() is used to send the email.