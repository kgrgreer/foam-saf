/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.pulse',
  name: 'PulsePMTableView',
  extends: 'foam.core.pm.PMTableView',

  documentation: `PMTableView for pulsePMDAO. Clear and Clear All act on the
    rows shown, honouring the filter, instead of pmInfoDAO.`,

  requires: [ 'foam.core.saf.pulse.PulsePMInfo' ],

  listeners: [
    {
      // PMInfo.TOTAL_TIME would be evaluated server-side against a PulsePMInfo.
      name: 'updateMax',
      isFramed: true,
      code: function() {
        var self = this;
        this.data.select(this.MAX(this.PulsePMInfo.TOTAL_TIME)).then(function(max) {
          self.maxTotalTime = max.value;
        });
      }
    }
  ],

  actions: [
    {
      name: 'clear',
      code: function(X) {
        X.tableView.data.remove(this);
        X.tableView.updateValues = ! X.tableView.updateValues;
      },
      tableWidth: 80
    },
    {
      name: 'clearAll',
      code: function(X) {
        this.data.removeAll();
        this.updateValues = ! this.updateValues;
      }
    }
  ]
});
