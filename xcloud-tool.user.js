// ==UserScript==
// @name         xCloud Tool
// @namespace    xbox-cloud
// @version      1.0
// @description  Improve Xbox Cloud Gaming on iPhone
// @match        https://www.xbox.com/*
// @grant        none
// ==/UserScript==

(function() {
'use strict';

console.log("xCloud Tool Running");

let msg = document.createElement("div");
msg.innerText = "xCloud Tool Active";
msg.style.position = "fixed";
msg.style.top = "10px";
msg.style.right = "10px";
msg.style.background = "green";
msg.style.color = "white";
msg.style.padding = "8px";
msg.style.zIndex = "9999";

document.body.appendChild(msg);

})();
