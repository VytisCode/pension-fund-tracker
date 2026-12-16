#!/usr/bin/env python3
"""Išsiunčia failo tekstą savininkui (RECIPIENT_EMAIL) per projekto Gmail – pvz. kodą, kurį jam reikia įklijuoti.
    python tools/mail_owner.py <failas> "<tema>"      (Actions → „Mail file to owner“)"""
import os
import smtplib
import sys
from email.mime.text import MIMEText
from email.utils import formatdate
from pathlib import Path

path, subject = Path(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else sys.argv[1]
user, password = os.environ["GMAIL_USER"].strip(), os.environ["GMAIL_PASSWORD"].strip()
to = [a.strip() for a in os.environ["RECIPIENT_EMAIL"].split(",") if a.strip()]
msg = MIMEText(path.read_text(encoding="utf-8"), "plain", "utf-8")
msg["Subject"], msg["From"], msg["To"], msg["Date"] = subject, user, ", ".join(to), formatdate(localtime=True)
with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as smtp:
    smtp.login(user, password)
    smtp.sendmail(user, to, msg.as_string())
print(f"Išsiųsta: {path} ({len(to)} gavėjui)")
