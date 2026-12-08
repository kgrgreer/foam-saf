/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.pulse',
  name: 'PulseOMRuleAction',
  implements: [ 'foam.core.ruler.RuleAction' ],

  documentation: `After-put rule on localOm5MinuteDAO: copies the 5 minute
    candlestick into pulseOm5MinuteDAO, stamped with this instance's health id,
    for SAF to forward to the PULSE monitor. A bucket the reduce cron puts again
    replaces the earlier copy, since the id is unchanged.`,

  javaImports: [
    'foam.core.analytics.Candlestick',
    'foam.core.app.Health',
    'foam.dao.DAO'
  ],

  methods: [
    {
      name: 'applyAction',
      javaCode: `
        PulseCandlestick c = new PulseCandlestick();
        c.copyFrom((Candlestick) obj);
        c.setHealth(((Health) x.get("Health")).getId().toSummary());
        ((DAO) x.get("pulseOm5MinuteDAO")).inX(x).put(c);
      `
    }
  ]
});
