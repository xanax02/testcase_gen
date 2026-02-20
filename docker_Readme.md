Follow these steps to configure and run your Dockerized application:

1. **Google OAuth credentials creation and updating config.json**
    - Refer to the instructions outlined in `Google_OAuth_Readme.md` file located in `Readme_files` to add the allowed urls to the project's authoried urls and to create the `client_id` and `client_secret`.
    - Add `google_client_id`, `google_client_secret` to `config.json`

2. **Add enabled apps to config.json**
   - "Include the apps you wish to deploy in the config.json file. For example: `enabled_apps: ['app1', 'app2', ...]`."

3. **Generating `SECRET_KEY` for the project**
   - Utilize the `generate_secret_key.py` function to create a secret key. 

4. **Postgres Setup and Database Credentials Creation**
   - Refer to the instructions outlined in the `Postgres_Server_Setup_Readme.md` file located in `Readme_files` to perform the necessary database setup. Obtain the following credentials: `database_name`, `user`, and `password`.

5. **Setup ChromaDB server for storing embeddings**
   - Refer to the instructions outlined in the `ChromaDB_Server_Setup_Readme.md` file located in `Readme_files` to perform the necessary chromadb server setup.

6. **Obtain the drive_cred.json file required for Google Drive Feature**
   - Refer to the instructions outlined in the `Drive_Cred_Creation_Readme.md` file located in `Readme_files` and create a `drive_cred.json` file.
   - Add the file `drive_cred.json` in the directory `\backend\chatbotUI\services\videoUtils\GoogleDrive\`

7. **Add the required configuration in local_settings.py file.**
    - Copy the `\backend\testcase_backend_project\local_settings.py.template` file to the directory `\backend\testcase_backend_project\testcase_backend_project\`, and rename it as `local_settings.py`. Populate this file with the credentials obtained from the previous steps.

8. **SSL Configurations**
    - Refer to the instructions outlined in the `ssl-creds-creation_Readme.md` file located in `Readme_files` to generate `ssl-certificate` and `ssl-key`
    - Place your SSL certificate in `testcases-ssl.crt` and SSL key in `testcases-ssl.key` .

9. **Nginx Configuration(Optional)**
    - Update Nginx configurations as needed:
    - Modify nginx.conf for general Nginx settings.

10. **Gunicorn Configuration(Optional)**
    - Customize Gunicorn settings by editing gunicorn_config.py according to your application's requirements.

11. **Create a `.env` File**
    - Navigate to the directory containing your Dockerfile to create a `.env` file and add the following lines to specify the path where the media files will be stored and tag for your Docker image:
        ```txt
        MEDIA_PATH=path_to_store_media_files_locally
        IMAGE_TAG=custom_image_tag_name
        ENCRYPTION_KEY=encryption_key_to_encrypt_sensitive_data
        FERNET_KEY=fernet_key
        ```
    - Replace path_to_store_media_files_locally with the actual path on your local system where you want to store the media files.
    - Add the following line to include the encryption key:

    ```plaintext
    ENCRYPTION_KEY=OnqmC1CM1NkaNbOilauw-8dBu7YGGH4p1QA7grzel78=
    ```
    - Generate an Encryption Key Using `Fernet`

    To generate a secure encryption key for use with `Fernet`, use the following Python code:

    ```python
    from cryptography.fernet import Fernet

    # Generate a new encryption key
    encryption_key = Fernet.generate_key()

    # Print the generated key
    print("Your encryption key:", encryption_key.decode())
    ```





12. **Run Docker Container**
    - Navigate to the directory containing your Dockerfile
    - Run the Docker Compose command to start the services defined in your docker-compose.yml file in detached mode:
        ```sh
        sudo docker-compose up -d
        ```
    - This command will start all services defined in your docker-compose.yml file and will manage the container names and port mappings based on the configuration in that file.

13. **Docker Container Logs**
    - Check the logs of the docker container using the following command:
        ```sh
        sudo docker-compose logs -f
        ```

14. **Access Your Application**
    - Wait for the application to start up. Access your application using the specified URLs (Ex: https://tg-t1-app.corp.cor.in, http://tg-t1-app.corp.cor.in).

    **Note: Make sure ChromaDB server is running, if not then use the command in `ChromaDB_Server_Setup_Readme.md` to run it**
