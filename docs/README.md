# Quantum Secure Web3 — architecture notes

This project explores how post-quantum cryptography, blockchain transactions and threat detection might fit into a single Web3 application. It is an experimental implementation, not a claim of independently verified quantum resistance.

![Architecture diagram](architecture-diagram.png)

| Directory | Responsibility |
| --- | --- |
| [backend](../backend/) | Node.js API, PostgreSQL integration and transaction services |
| [frontend](../frontend/) | React dashboard and transaction interface |
| [blockchain](../blockchain/) | Solidity contract and Truffle deployment |
| [cryptography](../cryptography/) | OQS integration and key-management experiments |
| [ai-security](../ai-security/) | Python threat-detection experiments |

## Local development

Run the services in separate terminals from their respective directories.

```sh
# backend
npm install
npm start

# frontend
npm install
npm start

# blockchain (requires a configured development network)
truffle migrate --network development

# ai-security
pip install -r requirements.txt
python app.py
```

Configure the database, development blockchain and service environment before running the complete system. Review the individual dependency files and cryptography integration before using any real keys or assets.
