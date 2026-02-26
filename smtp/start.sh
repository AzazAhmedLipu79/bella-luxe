#!/bin/sh
touch /etc/postfix/postfix-files

mkdir -p /var/spool/postfix/incoming /var/spool/postfix/deferred /var/spool/postfix/active /var/spool/postfix/flush
chown -R postfix:postfix /var/spool/postfix
chmod -R 700 /var/spool/postfix

# Ensure postfix directories exist
mkdir -p /var/spool/postfix
mkdir -p /var/spool/postfix/incoming
mkdir -p /var/spool/postfix/deferred
mkdir -p /var/spool/postfix/active

# Set correct permissions (Postfix typically runs as the postfix user)
chown -R postfix:postfix /var/spool/postfix
chmod 700 /var/spool/postfix
 

# Start rsyslog service
rsyslogd

postfix upgrade-configuration

# Start Postfix
postfix start-fg
