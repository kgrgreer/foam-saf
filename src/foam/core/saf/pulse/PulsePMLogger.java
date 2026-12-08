/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

package foam.core.saf.pulse;

import foam.core.app.Health;
import foam.core.pm.FoldReducePMLogger;
import foam.core.pm.PMInfo;
import foam.dao.DAO;
import foam.lang.X;

import java.util.Date;
import java.util.Map;

/**
 * pmLogger for PULSE: keeps the usual totals since start (pmInfoDAO) and also
 * folds every PM into a second set of totals that forward() sends to the
 * monitor and clears, so each forwarded row covers one interval.
 **/
public class PulsePMLogger
  extends FoldReducePMLogger
{
  protected final FoldReducePMLogger interval_ = new FoldReducePMLogger();

  public PulsePMLogger() {
  }

  @Override
  public void fold(Object op) {
    super.fold(op);
    interval_.fold(op);
  }

  /** Put the interval's totals into pulsePMDAO, for SAF to forward, and start a new interval. **/
  public void forward(X x) {
    Map<String, PMInfo> state  = (Map<String, PMInfo>) interval_.resetState();
    String              health = ((Health) x.get("Health")).getId().toSummary();
    Date                now    = new Date();
    DAO                 dao    = ((DAO) x.get("pulsePMDAO")).inX(x);

    for ( PMInfo pmi : state.values() ) {
      PulsePMInfo p = new PulsePMInfo();
      p.copyFrom(pmi);
      p.setCloseTime(now);
      p.setHealth(health);
      dao.put(p);
    }
  }
}
