# Milkiyat: Deploy aur Demo Guide 🚀

Ye guide step by step batati hai ke smart contract **Avalanche Fuji** pe kaise deploy karna hai aur website laptop pe kaise chalani hai.

> ⚠️ **Private key ya seed phrase kabhi kisi ko mat do**, na chat mein, na code mein. Deploy Remix + Core Wallet se hoga, private key kahin likhni nahi parti.

---

## Step 1: Wallet set up karo (Core ya MetaMask, 10 min)

> MetaMask use kar rahe ho to Step 1 skip karo, aur Step 3 ka **Option B** follow karo.

1. Chrome mein **Core Wallet** extension install karo: https://core.app/
2. Naya wallet banao (sirf hackathon ke liye, asli paise wala wallet mat use karna)
3. **Testnet mode on karo:** Core kholo, Settings → Advanced → **Testnet Mode** ON. Network ab **Avalanche Fuji (C-Chain)** dikhayega
4. **3 accounts banao** (Core mein "Add account"):
   - `Registrar`: is se contract deploy hoga, aur yahi approvals karega
   - `Owner`: property ka maalik (apply karega)
   - `Buyer`: property khareedega (demo ke liye)

## Step 2: Free test AVAX lo

1. Faucet kholo: https://build.avax.network/console/primary-network/faucet
2. Network **Fuji C-Chain** chuno, `Registrar` ka address paste karo, aur AVAX request karo
3. `Owner` aur `Buyer` ke liye bhi lo. Buyer ko property ki price + fees jitna AVAX chahiye, is liye **demo mein price chhoti rakho** (jaise 0.1 AVAX)

> Faucet kabhi login ya coupon code maangta hai. Organizers se coupon pooch lo, ya Core Wallet ke andar ka "Faucet" use karo. Registrar se doosre accounts mein AVAX "Send" bhi kar sakte ho.

## Step 3: Smart contract deploy karo ⭐ Zaroori shart

Do tareeqe hain. **Option B (terminal) sab se aasan hai**, kyun ke address khud website mein likh diya jata hai.

### Option B: Terminal se deploy (MetaMask key) ✅ Recommended

**1. MetaMask mein naya account banao** (sirf hackathon ke liye, asli paise wala nahi)
- MetaMask → account naam → **Add account** → naam: `Registrar (Fuji)`

**2. Fuji network add karo** (MetaMask → ☰ → Networks → **Add a custom network**)

| Field | Value |
|---|---|
| Network name | `Avalanche Fuji` |
| RPC URL | `https://api.avax-test.network/ext/bc/C/rpc` |
| Chain ID | `43113` |
| Currency symbol | `AVAX` |
| Block explorer | `https://subnets-test.avax.network/c-chain` |

**3. Faucet se AVAX lo** (Step 2 wala link), is account ke address pe

**4. Private key copy karo**
- MetaMask → account ke saath **⋮** → **Account details** → **Show private key** → password → copy

**5. Key Hardhat mein save karo** (sirf aapke laptop pe save hoti hai, project ya GitHub mein nahi jati)
```bash
cd contracts
npx hardhat vars set FUJI_PRIVATE_KEY
```
Key paste karo aur Enter dabao (screen pe nazar nahi aayegi, ye normal hai).

**6. Deploy karo 🚀**
```bash
npm run deploy:fuji
```
✅ Aisa aayega:
```
Deployer (Registrar): 0x...
Balance: 2.0 AVAX
MilkiyatRegistry deployed to 0xABC... on fuji (chain 43113)
View on the explorer: https://subnets-test.avax.network/c-chain/address/0xABC...
```
Address **khud** `frontend/src/blockchain/addresses.json` mein likh diya jata hai ✅

**7. Website ko Fuji pe chalao**
- `frontend/.env.local` **delete** karo (warna website local blockchain dhoondti rahegi)
- `npm start` band kar ke dobara chalao
- MetaMask mein **Registrar (Fuji)** account select karo, kyun ke jis ne deploy kiya wahi **Registrar** hai

**8. Push karo** (ya address mujhe bhej do):
```bash
git add frontend/src/blockchain/addresses.json
git commit -m "Add Fuji contract address"
git push
```

> ⚠️ Private key **kabhi kisi ko mat bhejna** aur kahin commit mat karna. Key hatani ho to: `npx hardhat vars delete FUJI_PRIVATE_KEY`
>
> Owner aur Buyer ke liye MetaMask mein 2 aur naye accounts banao, aur Registrar se unhe thora AVAX **Send** kar do.

| Error | Hal |
|---|---|
| `No deployer account for network "fuji"` | Step 5 nahi hua: `npx hardhat vars set FUJI_PRIVATE_KEY` |
| `This wallet has no AVAX` | Faucet se AVAX lo (Step 3) |
| `HHE22: non-local installation` | `contracts` mein pehle `npm install` |

### Option A: Remix se deploy (browser)

1. Contract ki file kholo: [`contracts/remix/MilkiyatRegistry.flat.sol`](contracts/remix/MilkiyatRegistry.flat.sol). GitHub pe **"Raw"** dabao aur **saara text copy** karo
2. https://remix.ethereum.org kholo
3. Left side **File explorer** mein nayi file banao: `MilkiyatRegistry.sol`, aur copy kiya hua text paste karo
4. **Solidity Compiler** tab (left side ka 2nd icon):
   - Compiler: **0.8.24**
   - "Advanced Configurations" kholo: **Enable optimization** ✅ (runs `200`), EVM version: **cancun**
   - **Compile MilkiyatRegistry.sol** dabao (green tick aana chahiye)
5. **Deploy & Run** tab (3rd icon):
   - Environment: **Injected Provider - Core** (ya "Injected Provider - MetaMask")
   - Core Wallet mein **Registrar** account selected ho, aur network **Fuji (43113)** ho
   - Contract dropdown: **MilkiyatRegistry**
   - **Deploy** dabao, aur Core Wallet mein **Approve** karo
6. Neeche "Deployed Contracts" mein address aayega (`0x...`). **Copy karo** 📋
7. Check karo: https://subnets-test.avax.network/c-chain pe address search karo, contract nazar aana chahiye ✅

> Jo wallet deploy karta hai wahi **Registrar** banta hai.

## Step 4: Address website mein daalo (sirf Option A ke liye, Option B mein ye khud ho jata hai)

File [`frontend/src/blockchain/addresses.json`](frontend/src/blockchain/addresses.json) kholo aur `43113` wali line add karo:

```json
{
  "31337": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  "43113": "0xAAPKA_CONTRACT_ADDRESS"
}
```

**Ya** code badle baghair: `frontend/.env` file banao aur usme likho `REACT_APP_CONTRACT_ADDRESS=0xAAPKA_ADDRESS`, phir `npm start` dobara chalao.

Phir commit aur push karo (ya address mujhe bhej do, main daal doonga. Address public hota hai, share karna safe hai).

## Step 5: Website chalao (laptop pe)

Pehli baar install karo: **Node.js LTS** (https://nodejs.org) aur **Git**.

```bash
git clone https://github.com/jasimjamil/blockchsin_realsatte.git
cd blockchsin_realsatte/frontend
npm install
npm start
```

Browser mein **http://localhost:3000** khulega. Website default mein **Fuji** se baat karti hai.

## Step 6 (optional): Firebase

Firebase ke baghair bhi app chalti hai: applications aur photos **isi browser** mein save hoti hain (localStorage). Ek hi laptop pe demo ke liye ye kaafi hai.

Agar applications **doosre devices** pe bhi dikhani hain:
1. https://console.firebase.google.com pe naya project banao
2. **Firestore Database** banao (test mode) aur **Storage** on karo (test mode)
3. Project settings → "Your apps" → Web app add karo aur config copy karo
4. `frontend/.env.example` ko copy kar ke `frontend/.env` banao, values bharo, aur `npm start` dobara chalao

---

## 🧪 Demo Mode (judges try it without MetaMask)

The website has built-in **demo accounts** (Owner, Registrar, Buyer). Anyone opening the link can pick a role from the top bar and try the whole flow, **no wallet needed**. The transactions are real Fuji transactions.

**One-time setup (5 min):**

1. **Give the demo registrar permission + send it test AVAX** (uses your deployer key, the one saved with `npx hardhat vars set FUJI_PRIVATE_KEY`):
```bash
cd contracts
npm run setup:demo:fuji
```
✅ It grants the REGISTRAR role to the demo registrar and tops up the 3 demo accounts (~0.29 AVAX total).

2. **Add the 3 demo keys** (you get them in a separate file, never commit them):
   - Locally: put them in `frontend/.env`, then restart `npm start`
   - Vercel: Project → Settings → **Environment Variables** → add `REACT_APP_DEMO_OWNER_KEY`, `REACT_APP_DEMO_REGISTRAR_KEY`, `REACT_APP_DEMO_BUYER_KEY` → **Redeploy**

✅ The top bar now shows **DEMO · Owner** and a purple **Demo Mode** bar.

> These are throwaway testnet accounts. Anyone with the link can use them, which is fine for a demo, but they only hold a little test AVAX. If they run out, run `npm run setup:demo:fuji` again (after getting AVAX from the faucet).

**Judge flow:** Register → **Fill with sample data** → Submit → **Next: review as Registrar** → **Review application** (PDF + checklist) → **Approve & record** → Verify with the downloaded original / forged deed → Owner lists → Buyer buys.

---

## 🎤 Demo script (3–4 min)

| # | Account (Core mein switch karo) | Kya karna hai | Judges kya dekhenge |
|---|---|---|---|
| 1 | Owner | **Connect Wallet** → **Register** page → plot no., city, area, photo aur deed PDF bharo → Submit | Deed ka SHA-256 fingerprint, "Application submitted" |
| 2 | Registrar | **Registrar** tab → **Approve & record** → Core mein Approve | "Registered on Avalanche as Deed #1" |
| 3 | Registrar | Approved tab → **Fraud test: register again** | ❌ "Blocked by smart contract: Plot already registered" |
| 4 | Koi bhi | **Verify** → city aur plot no. daal kar search karo | Owner, history, contract ka link |
| 5 | Koi bhi | Verify page pe **asli PDF** upload karo, phir **edited PDF** | ✅ Original / ❌ Tampered |
| 6 | Owner | Property page → **List for sale** (0.1 AVAX) | Market mein listing |
| 7 | Buyer | Property page → **Buy** → Approve | Paisa aur ownership ek transaction mein, history mein 2 owners |
| 8 | Registrar | Property page → **Registrar: transfer ownership** → reason "Inheritance (wirasat)" | History mein 3rd entry: "Registrar transfer" |
| 9 | Koi bhi | **Ownership certificate** → QR code | Printable certificate |
| 10 | Koi bhi | **Home** → neeche "Live activity" | Saari registrations, sales aur transfers |

**Tips:**
- Tampered PDF banane ke liye asli PDF ki copy bana kar usme ek letter badal do (ya koi doosri file use karo)
- Demo se pehle ek property register kar ke rakh lo, backup ke taur pe
- Poore demo ki **video record** kar lo, agar internet fail ho jaye
- Mobile hotspot backup mein rakho

---

## 🛠 Developers: local blockchain pe chalana

> ⚠️ Pehle `npm install` zaroor chalao. Warna `npx` internet se Hardhat ka doosra version (3) uthata hai aur error deta hai: "HHE22: non-local installation of Hardhat".

```bash
cd contracts
npm install
npx hardhat test          # 9 tests
npx hardhat node          # alag terminal mein chalta rahe
npx hardhat run scripts/deploy.js --network localhost
```

Phir `frontend/.env.local` mein `REACT_APP_CHAIN_ID=31337` likho, aur Core/MetaMask mein network "Localhost 8545" (chain 31337) add karke Hardhat ka koi test account import karo.

## ❓ Masle aur hal

| Masla | Hal |
|---|---|
| Upar peeli patti: "Smart contract address is not set" | Step 4 nahi hua. `addresses.json` mein `43113` ka address daalo |
| "Wrong network" | Header mein button dabao, Core Fuji pe switch ho jayega. Testnet Mode on hona chahiye |
| "Only the registrar wallet can do this" | Core mein woh account select karo jis se contract deploy kiya tha |
| "Not enough AVAX" | Faucet se aur AVAX lo |
| `HHE22: non-local installation of Hardhat` | `contracts` folder mein pehle `npm install` chalao, phir `npx hardhat test` |
| Registrar ko application nazar nahi aa rahi | Firebase ke baghair applications sirf **usi browser** mein hoti hain. Owner aur Registrar dono ek hi Chrome mein Core account switch kar ke chalao |
