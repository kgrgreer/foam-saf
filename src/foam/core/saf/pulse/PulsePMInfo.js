/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.pulse',
  name: 'PulsePMInfo',

  implements: [
    'foam.core.app.HealthAware'
  ],

  documentation: `PM totals for one interval (about 5 minutes) of one instance,
    forwarded to the PULSE monitor. min and max are for the interval only.
    Not a PMInfo subclass: Java cannot change a subclass's id type.`,

  ids: [ 'closeTime', 'key', 'name', 'health' ],

  searchColumns: [ 'health', 'key', 'name' ],

  tableColumns: [
    'health',
    'closeTime',
    'key',
    'name',
    'count',
    'minTime',
    'average',
    'maxTime',
    'totalTime'
  ],

  properties: [
    {
      class: 'DateTime',
      name: 'closeTime',
      documentation: 'When the interval ended.',
      visibility: 'RO'
    },
    {
      class: 'String',
      name: 'key',
      label: 'Class',
      visibility: 'RO',
      tableWidth: 200
    },
    {
      class: 'String',
      name: 'name',
      visibility: 'RO',
      tableWidth: 450
    },
    {
      class: 'Int',
      name: 'count',
      visibility: 'RO',
      tableWidth: 120
    },
    {
      class: 'Duration',
      name: 'minTime',
      label: 'Min',
      visibility: 'RO'
    },
    {
      class: 'Duration',
      // In 1/1000th of a ms, as PMInfo.average.
      name: 'average',
      label: 'Avg',
      visibility: 'RO',
      transient: true,
      tableCellFormatter: function(value) {
        if ( value < 1000 && value > 1 ) {
          this.add((value/1000).toFixed(3) + 'ms');
        } else {
          this.add(foam.lang.Duration.duration(value/1000));
        }
      },
      getter: function() { return this.count ? (1000 * this.totalTime / this.count) : 0; },
      javaGetter: `if ( getCount() == 0 ) return 0l; return (long) (Math.round( ( 1000.0 * (float)getTotalTime() / (float)getCount() ) ));`
    },
    {
      class: 'Duration',
      name: 'maxTime',
      label: 'Max',
      visibility: 'RO'
    },
    {
      class: 'Long',
      name: 'totalTime',
      label: 'Temperature',
      visibility: 'RO',
      tableCellFormatter: { class: 'foam.core.pm.PMTemperatureCellFormatter' }
    }
  ]
});
