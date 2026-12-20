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
    'foam.dao.DAO',
    'foam.lang.ContextAgent',
    'foam.lang.X'
  ],

  methods: [
    {
      name: 'applyAction',
      javaCode: `
        // A rule's x is read-only, so the copy goes through the agency with the ruler's context.
        agency.submit(x, new ContextAgent() {
          @Override
          public void execute(X x) {
            PulseCandlestick c = new PulseCandlestick();
            c.copyFrom((Candlestick) obj);
            c.setHealth(((Health) x.get("Health")).getId().toSummary());
            ((DAO) ruler.getX().get("pulseOm5MinuteDAO")).put(c);
          }
        }, "PulseOMRuleAction");
      `
    }
  ]
});
