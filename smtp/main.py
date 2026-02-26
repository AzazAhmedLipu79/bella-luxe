import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

smtp_server = "104.21.49.149"  # Your SMTP server IP
smtp_port = 587  # TLS Port
sender_email = "support@chanderdesh.com"
recipient_email = "lipuahmedazaz79@gmail.com"
password = "@Galaxy1234"  # Your email password or app password

# Create the email
message = MIMEMultipart()
message["From"] = sender_email
message["To"] = recipient_email
message["Subject"] = "Test Email"

body = "This is a test email sent using Python."
message.attach(MIMEText(body, "plain"))

try:
    # Establish connection with the server
    with smtplib.SMTP(smtp_server, smtp_port) as server:
        server.starttls()  # Secure the connection using TLS
        server.login(sender_email, password)
        server.sendmail(sender_email, recipient_email, message.as_string())
        print("Email sent successfully")
except Exception as e:
    print(f"Failed to send email: {e}")
