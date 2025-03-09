exports.detectThreat = async (req, res) => {
    try {
      const { transactionData } = req.body;
      // Placeholder logic for threat detection
      const isThreat = Math.random() < 0.5; // Simulating a threat detection system
      res.json({ transactionData, threatDetected: isThreat });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };