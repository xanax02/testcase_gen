#!/bin/bash

# Function to parse JSON file and extract variable values using jq
parse_json_file() {
    json_file="$1"
    var_name="$2"

    # Use jq to extract the value of the specified variable from the JSON file
    jq -r ".$var_name" "$json_file"
}

# Parse the JSON file and extract variables
google_client_id=$(parse_json_file "/testcase_app/config.json" "google_client_id")
google_client_secret=$(parse_json_file "/testcase_app/config.json" "google_client_secret")
enabled_apps=$(parse_json_file "/testcase_app/config.json" "enabled_apps")
ip_addr=$(parse_json_file "/testcase_app/config.json" "ip_addr")

# Generate Nginx configuration file with variable substitution
cat <<EOF > /etc/nginx/sites-available/testcase_generation.conf
server {
        server_name 0.0.0.0;
        listen 443 ssl;

        ssl on;
        ssl_certificate /etc/ssl/certs/testcases-ssl.crt;
        ssl_certificate_key /etc/ssl/private/testcases-ssl.key;

        proxy_read_timeout 600s;
        proxy_connect_timeout 600s;
        proxy_send_timeout 600s;

        error_page 413 /error_413;

        location / {
            root /testcase_app/ui/build;
        }
        location /error_413 {
                proxy_pass http://localhost:8000/error_413/;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header X-Forwarded-Proto \$scheme;
        }
        location /admin {
                proxy_pass http://localhost:8000/admin;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
        }
        location /api {
                proxy_pass http://localhost:8000/api;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
        }
        location /playground {
                proxy_pass http://localhost:8000/playground;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
        }
        location /redoc {
                proxy_pass http://localhost:8000/redoc;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
        }
        location /media {
                proxy_pass http://localhost:8000/media;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
                #add_header Accept-Ranges bytes;
                #try_files \$uri \$uri/ =404;
        }
        location /media/uploaded_files/ {
                proxy_pass http://localhost:8000/media/uploaded_files/;
                proxy_set_header Host \$host;
                proxy_set_header X-Real-IP \$remote_addr;
                proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
                add_header Accept-Ranges bytes;
        }
        location /static/ {
                root /testcase_app/ui/build;
        }
}
server {
        listen 80;
        server_name 0.0.0.0;
        return 301 https://\$host\$request_uri;
}
EOF

ln -s /etc/nginx/sites-available/testcase_generation.conf /etc/nginx/sites-enabled/

nginx -t

# Generate Nginx configuration file with variable substitution
cat <<EOF > /testcase_app/ui/.env
REACT_APP_GOOGLE_CLIENT_ID = '${google_client_id}'
PROXY_TARGET='http://127.0.0.1:8000'
EOF

# Navigate to Django project directory if not already in /testcase_app
cd /testcase_app/backend/testcase_backend_project  # Adjust this path to where your manage.py is located

python3.10 manage.py migrate

yes | python3.10 manage.py collectstatic --noinput


# Run Django management command
python3.10 manage.py setup_config --name client_id --value "$google_client_id"
python3.10 manage.py setup_config --name secret_key --value "$google_client_secret"
python3.10 manage.py setup_config --name enabled_apps --value "$enabled_apps"
python3.10 manage.py setup_config --name llm_model_for_second_iteration --value "$llm_model_for_second_iteration"
python3.10 manage.py setup_config --name llm_model_for_review --value "$llm_model_for_review"
python3.10 manage.py loaddata ./testcase_backend_app/fixtures/dev/llm_fixtures.json
python3.10 manage.py loaddata ./testcase_backend_app/fixtures/dev/conversation_type_fixtures.json
python3.10 manage.py loaddata ./testcase_backend_app/fixtures/dev/prompts_fixture.json
python3.10 manage.py loaddata ./testcase_backend_app/fixtures/dev/mappingllmtoprompt_fixtures.json
python3.10 manage.py loaddata ./chatbotUI/fixtures/dev/cbconversation_type_fixtures.json
python3.10 manage.py loaddata ./chatbotUI/fixtures/dev/cbmappingllmtoprompt_fixtures.json
python3.10 manage.py loaddata ./testcode_app/fixtures/dev/tcmappingllmtoprompt_fixtures.json

cp /testcase_app/backend/testcase_backend_project/conf/supervisord.conf /etc/supervisor/supervisord.conf
cp /testcase_app/backend/testcase_backend_project/conf/supervisor_docker.d/do_task.conf /etc/supervisor/conf.d/
cp /testcase_app/backend/testcase_backend_project/conf/supervisor_docker.d/cancel_task.conf /etc/supervisor/conf.d/
cp /testcase_app/backend/testcase_backend_project/conf/supervisor_docker.d/llm_response_gen_task.conf /etc/supervisor/conf.d/

service supervisor stop
service supervisor start
supervisorctl reload

cd /testcase_app/ui

npm i --legacy-peer-deps 
npm run build

cp -r /testcase_app/backend/testcase_backend_project/static_root/* /testcase_app/backend/static/
cp -r /testcase_app/backend/testcase_backend_project/static_root/* /testcase_app/ui/build/static/

cd /testcase_app/backend/testcase_backend_project  # Adjust this path to where your manage.py is located

# Start NGINX
nginx -g 'daemon off;' &

# Register schedule task
python3.10 manage.py schedule_check_idle_instances

# Start Qcluster
python3.10 manage.py qcluster &

# Start Gunicorn
exec gunicorn --config gunicorn_config.py testcase_backend_project.wsgi:application
