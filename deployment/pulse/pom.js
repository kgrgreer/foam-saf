/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.POM({
  name: 'pulse',
  help: `PULSE OM and PM forwarding. Each instance copies its 5 minute OM
candlesticks into pulseOm5MinuteDAO and, every 5 minutes, its PM totals for the
interval into pulsePMDAO; SAF forwards both to the monitor, which keeps them in
memory. Include from both the pulse client and the pulse server deployments.`
});
