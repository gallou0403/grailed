import { MESSAGING_PORT } from "@src/common";
import { BaseMessage } from "@src/types";
import reloadOnUpdate from "virtual:reload-on-update-in-background-script";

reloadOnUpdate("pages/background");

console.log("background loaded");

chrome.runtime.onConnect.addListener((port) => {
  console.log("background connection request to", port.name);
  if (port.name !== MESSAGING_PORT) return;
  port.onMessage.addListener((msg: BaseMessage) => {
    console.log("background received message", msg);

    /*
    TODO

    implement a message handler that will take message received and handle
    the request to fetch all user items from the marketplace.
  */
  });
});

chrome.action.onClicked.addListener(() => {
  chrome.runtime.openOptionsPage();
});
