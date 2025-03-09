from oqs import Signature

def generate_post_quantum_keys():
    with Signature("Dilithium2") as signer:
        public_key = signer.generate_keypair()
        return public_key, signer.export_secret_key()