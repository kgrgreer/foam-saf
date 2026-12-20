/**
 * @license
 * Copyright 2025 The FOAM Authors. All Rights Reserved.
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf',
  name: 'EasyDAORefines',
  refines: 'foam.dao.EasyDAO',

  properties: [
    {
      class: 'String',
      name: 'safBroadcastPredicate',
      documentation: 'FScript predicate; an object is store-and-forwarded only when it matches. Empty = forward all.'
    },
    {
      class: 'Boolean',
      name: 'safPersist',
      documentation: 'Journal the rows received from a SAF peer (JDAO_CMD) rather than only holding them in the MDAO (MDAO_CMD).'
    }
  ],

  methods: [
    {
      name: 'getClusterDelegate',
      args: 'foam.dao.DAO delegate',
      type: 'foam.dao.DAO',
      javaCode: `
        if ( /* getMdao() != null &&*/
             getSaf() ) {
          return new foam.core.saf.SAFBroadcastDAO.Builder(getX())
            .setCSpec(getCSpec())
            .setSafBroadcastPredicate(getSafBroadcastPredicate())
            .setSafPersist(getSafPersist())
            .setDelegate(delegate)
            .build();
        }
        return delegate;
      `
    }
  ]
});
