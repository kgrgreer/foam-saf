/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf',
  name: 'EasyDAOSAFPersistRefines',
  refines: 'foam.dao.EasyDAO',

  properties: [
    {
      name: 'safPersist',
      class: 'Boolean',
      value: true
    }
  ]
});
