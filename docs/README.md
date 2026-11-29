# Quantum Secure Web3

These notes describe an experimental architecture combining post-quantum cryptography, blockchain transactions and threat detection.

![Architecture diagram](architecture-diagram.png)

The [backend](../backend/) uses Node.js and PostgreSQL. A [React frontend](../frontend/) provides the transaction interface. Solidity contracts and Truffle configuration are under [blockchain](../blockchain/), with OQS and key management experiments under [cryptography](../cryptography/) and Python detection work in [ai-security](../ai-security/).

## Starting the services

Run each command from its respective directory:

```sh
# backend and frontend, separately
npm install
npm start

# blockchain
truffle migrate --network development

# ai-security
pip install -r requirements.txt
python app.py
```

Configure PostgreSQL, the local blockchain and service environment first. This is research code, not a verified quantum-resistant system; review the integrations before using real keys or assets.
