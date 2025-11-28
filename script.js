window.addEventListener('DOMContentLoaded', async () => {
  // Replace with your deployed contract address
  const contractAddress = "0x34433bbB0A81cE4980E84d23F1D4cDf937064EfF";

  // ABI of your contract
  const abi = [
    {
      "inputs": [{"internalType": "string","name": "_note","type": "string"}],
      "name": "setNote",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getNote",
      "outputs": [{"internalType": "string","name": "","type": "string"}],
      "stateMutability": "view",
      "type": "function"
    }
  ];

  // Connect to MetaMask
  const provider = new ethers.providers.Web3Provider(window.ethereum, 97); // 97 = BSC Testnet
  await provider.send("eth_requestAccounts", []);

  const signer = provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);
  console.log("Contract loaded:", contract);

  // Make functions global for HTML buttons
  window.setNote = async () => {
    const note = document.getElementById("note").value;
    if (!note) return alert("Please enter a note first.");
    try {
      const tx = await contract.setNote(note);
      await tx.wait(); // wait for transaction to be mined
      console.log("Note saved:", note);
      alert("Note saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving note. Check console.");
    }
  };

  window.getNote = async () => {
    try {
      const note = await contract.getNote();
      console.log("Note fetched:", note);
      document.getElementById("result").innerText = note;
    } catch (err) {
      console.error(err);
      alert("Error fetching note. Check console.");
    }
  };
});
