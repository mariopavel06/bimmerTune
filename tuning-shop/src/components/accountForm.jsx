import { useState } from "react";

import SignInButton from "./signInButton.jsx";
import CreateAccountButton from "./createAccountButton.jsx";

function AccountForm({ setUser }) {
  const [activeButton, setActiveButton] = useState("sign");

  return (
    <>
      <div className="account-form">
        <div className="account-options">
          <button
            type="button"
            className={
              activeButton === "sign" ? "account-btn active" : "account-btn"
            }
            onClick={() => setActiveButton("sign")}
          >
            Sign In
          </button>
          <button
            type="button"
            className={
              activeButton === "create" ? "account-btn active" : "account-btn"
            }
            onClick={() => setActiveButton("create")}
          >
            Create Account
          </button>
        </div>
        {activeButton === "sign" && <SignInButton setUser={setUser} />}
        {activeButton === "create" && <CreateAccountButton setUser={setUser} />}
      </div>
    </>
  );
}

export default AccountForm;
