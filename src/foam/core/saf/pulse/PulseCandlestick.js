/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.pulse',
  name: 'PulseCandlestick',

  implements: [
    'foam.core.app.HealthAware'
  ],

  documentation: `A 5 minute OM candlestick forwarded to the PULSE monitor.
    health (hostname:appName) is part of the id, so the same OM from two
    instances in the same 5 minutes are two rows on the monitor. Not a
    Candlestick subclass: Java cannot change a subclass's id type.`,

  ids: [ 'closeTime', 'key', 'health' ],

  searchColumns: [ 'health', 'key' ],

  tableColumns: [
    'health',
    'key',
    'closeTime',
    'count',
    'min',
    'max',
    'average',
    'total'
  ],

  properties: [
    {
      class: 'String',
      name: 'key',
      visibility: 'RO',
      tableWidth: 300
    },
    {
      class: 'DateTime',
      name: 'closeTime',
      visibility: 'RO',
      tableWidth: 170
    },
    {
      class: 'Float',
      name: 'count',
      visibility: 'RO'
    },
    {
      class: 'Float',
      name: 'min',
      visibility: 'RO'
    },
    {
      class: 'Float',
      name: 'max',
      visibility: 'RO'
    },
    {
      class: 'Float',
      name: 'total',
      visibility: 'RO'
    },
    {
      class: 'Float',
      name: 'average',
      visibility: 'RO',
      transient: true,
      javaGetter: 'return getCount() > 0 ? getTotal() / getCount() : 0;',
      expression: function(total, count) {
        return count ? total / count : 0;
      }
    }
  ]
});
