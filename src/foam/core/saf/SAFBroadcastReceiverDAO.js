/**
 * @license
 * Copyright 2025 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf',
  name: 'SAFBroadcastReceiverDAO',
  extends: 'foam.dao.ProxyDAO',

  javaImports: [
    'foam.lang.FObject',
    'foam.lang.X',
    'foam.dao.DAO',
    'foam.dao.DOP',
    'foam.core.pm.PM',
    'foam.core.logger.StdoutLogger',
    'foam.core.saf.SAFEntry'
  ],

  methods: [
    {
      name: 'put_',
      javaCode: `
      PM pm = PM.create(x, this.getClass().getSimpleName(), "put");
      SAFSupport support = (SAFSupport) x.get("safSupport");
      SAFEntry entry = (SAFEntry) obj;

      DAO dao = ((DAO) x.get(entry.getCSpecName()));
      if ( dao == null ) {
        StdoutLogger.instance().warning("SAFBroadcastReceiverDAO,CSpec not found", entry.getCSpecName());
        return obj;
      }
      // A DAO without the SAF decorator does not answer SAF_STORE_CMD.
      DAO store = (DAO) dao.cmd_(x, SAFBroadcastDAO.SAF_STORE_CMD);
      if ( store == null ) store = (DAO) dao.cmd_(x, DAO.MDAO_CMD);
      if ( store == null ) {
        StdoutLogger.instance().error("SAFBroadcastReceiverDAO,DAO not found", entry.getCSpecName());
        // Alarm? - this may cause a feedback loop.
        return obj;
      }
      try {
        FObject nu = entry.getObject();
        if ( support.getVerbose() ) StdoutLogger.instance().debug("SAFBroadcastReceiverDAO,receive",entry.getCSpecName(), entry.getDop(), nu);
        if ( DOP.PUT == entry.getDop() ) {
          nu = store.put_(x, nu);
        } else if ( DOP.REMOVE == entry.getDop() ) {
          nu = store.remove_(x, nu);
        } else {
          throw new UnsupportedOperationException(entry.getDop().toString());
        }
        return nu;
      } catch (Throwable t) {
        pm.error(x, entry, t);
        StdoutLogger.instance().error("put", entry, t.getMessage(), t);
        throw t;
      } finally {
        pm.log(x);
      }
      `
    }
  ]
});
