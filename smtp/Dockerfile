# Use Alpine as base image
FROM alpine:latest

# Install Postfix and other necessary packages
RUN apk add --no-cache postfix rsyslog

# Create necessary directories
RUN mkdir -p /var/spool/postfix /etc/postfix /var/log/mail

# Copy configuration files into container
COPY config/main.cf /etc/postfix/
COPY config/master.cf /etc/postfix/



# Expose necessary ports
EXPOSE 587 25 465 33587 32525

# Copy entrypoint script
COPY start.sh /start.sh
RUN chmod +x /start.sh



# Start Postfix and rsyslog when container runs
CMD ["/start.sh"]
