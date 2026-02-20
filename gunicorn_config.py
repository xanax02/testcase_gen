# gunicorn_config.py

bind = '0.0.0.0:8000'
workers = 5
threads = 2
worker_class = 'gevent'
worker_connections = 1000
max_requests = 1000
max_requests_jitter = 100
timeout = 500
graceful_timeout = 600
keepalive = 1000
accesslog = '/var/log/gunicorn/access.log'
errorlog = '/var/log/gunicorn/errors.log'
loglevel = 'debug'
