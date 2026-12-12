/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.POM({
  name: "pulse",
  files: [
    { name: "PulseCandlestick",                     flags: "js|java" },
    { name: "PulseOMRuleAction",                    flags: "js|java" },
    { name: "PulsePMInfo",                          flags: "js|java" },
    { name: "PulsePMTableView",                     flags: "web" }
  ],
  javaFiles: [
    { name: "PulsePMLogger" }
  ]
});
