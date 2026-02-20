# Use an official Ubuntu latest as a parent image
FROM ubuntu:22.04

# Set non-interactive environment variable
ENV DEBIAN_FRONTEND=noninteractive
ENV FERNET_KEY=""

USER root

# Install necessary prerequisites
RUN apt-get update && \
    apt-get install -y wget gnupg2 apt-transport-https software-properties-common poppler-utils curl && \
    apt-get clean


RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs

# Update the package list and install required packages
RUN apt-get update && apt-get install -y \
    python3.10 \
    python3.10-distutils \
    python3.10-dev \
    python3.10-venv \
    python3-pip \
    openssl \
    nginx \
    certbot \
    supervisor \
    libmediainfo0v5 \
    ffmpeg \
    python3-certbot-nginx \
    jq \
    git \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*
# Install pyOpenSSL
RUN python3.10 -m pip install pip --upgrade
RUN pip install pyopenssl --upgrade

# Install Gunicorn directly
RUN python3.10 -m pip install --no-cache-dir gunicorn gevent

# Set up working directory
WORKDIR /testcase_app

# Copy ssl certificate and key
COPY ./testcases-ssl.crt /etc/ssl/certs/testcases-ssl.crt
COPY ./testcases-ssl.key /etc/ssl/private/testcases-ssl.key

# Copy nginx and gunicorn configuration files to the appropriate locations
COPY ./nginx.conf /etc/nginx/nginx.conf
COPY ./gunicorn_config.py /testcase_app/backend/testcase_backend_project/gunicorn_config.py

RUN python3.10 -m pip install --upgrade pip setuptools wheel

# Copy requirements.txt file and install dependencies
COPY ./backend/requirements.txt /testcase_app/requirements.txt
RUN python3.10 -m pip install --no-cache-dir -r /testcase_app/requirements.txt

#Copy config file
COPY ./config.json /testcase_app/config.json

# Copy frontend and backend directories into the container
COPY ./ui /testcase_app/ui
COPY ./backend /testcase_app/backend

# Test the NGINX configuration
RUN nginx -t

# Copy the startup script
COPY ./startup.sh /usr/local/bin/startup.sh
RUN chmod +x /usr/local/bin/startup.sh

# Command to run the startup script
CMD ["/usr/local/bin/startup.sh"]
