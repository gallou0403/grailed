import React from "react";
import "@pages/sync/Sync.scss";
import { BaseMessage } from "@src/types";
import { MESSAGING_PORT } from "@src/common";

const port = chrome.runtime.connect({ name: MESSAGING_PORT });

const SyncPage = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const storename = e.currentTarget.storename.value;
    port.postMessage({
      type: "storename:input",
      payload: storename,
    } as BaseMessage);
  };

  /*
  TODO

  Handle the responses processed by the background script
  and display the results to the user in a simple table
  */

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <div>Type storename here</div>
        <input type="text" name="storename" defaultValue="JURAVEL_VINTAGE" />
        <small>Eg.: https://www.grailed.com/[storenamehere]</small>
        <button type="submit">Sync</button>
      </form>
      <div className="Results-section">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Title</th>
              <th>Price</th>
              <th>Condition</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody>
            {/* <!-- TODO Do your magic here --> */}
            {/* <!-- Styling is important, but it's ok to be simple here --> */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SyncPage;
