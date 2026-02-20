import random
import string

def generate_secret_key():
    # Define the characters to be used in the secret key
    characters = string.ascii_letters + string.digits + string.punctuation
    # Generate the secret key using random.choice
    secret_key = ''.join(random.SystemRandom().choice(characters) for _ in range(50))
    return secret_key

print(generate_secret_key())
