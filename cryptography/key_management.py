import json
import os

def save_keys(public_key, private_key, filename="keys.json"):
    keys = {"public_key": public_key.hex(), "private_key": private_key.hex()}
    with open(filename, "w") as file:
        json.dump(keys, file)

def load_keys(filename="keys.json"):
    if os.path.exists(filename):
        with open(filename, "r") as file:
            keys = json.load(file)
        return bytes.fromhex(keys["public_key"]), bytes.fromhex(keys["private_key"])
    return None, None