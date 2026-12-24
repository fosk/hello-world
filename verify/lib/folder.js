'use strict';
// The folder of a program from its name: hello-ada.adb is in languages/a/. The programs of esolang/ follow the same rule.
module.exports = (parent, name) => {
  const initial = name['hello-'.length].toLowerCase();
  return `${parent}/${/[0-9]/.test(initial) ? '0-9' : initial}/`;
};
