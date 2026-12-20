/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.test',
  name: 'SAFPersistTest',
  extends: 'foam.core.test.Test',

  documentation: `Unit test for safPersist: which store SAFBroadcastDAO names for
SAF_STORE_CMD, and whether a row applied by SAFBroadcastReceiverDAO survives a
journal replay, including on an unloaded DAO.`,

  javaImports: [
    'foam.core.boot.CSpec',
    'foam.core.fs.FileSystemStorage',
    'foam.core.partition.AbstractPartitionedDAO',
    'foam.core.fs.Storage',
    'foam.core.saf.SAFBroadcastDAO',
    'foam.core.saf.SAFBroadcastReceiverDAO',
    'foam.core.saf.SAFEntry',
    'foam.dao.DAO',
    'foam.dao.DOP',
    'foam.dao.EasyDAO',
    'foam.dao.JournalType',
    'foam.dao.MDAO',
    'foam.dao.java.JDAO',
    'foam.lang.X',
    'java.io.File'
  ],

  methods: [
    {
      name: 'runTest',
      javaCode: `
      String dir = System.getProperty("java.io.tmpdir") + File.separator + "safPersistTest_" + System.nanoTime();
      new File(dir).mkdirs();
      FileSystemStorage fs = new FileSystemStorage(dir);
      X tx = x.put(Storage.class, fs).put(FileSystemStorage.class, fs);

      MDAO mdao = new MDAO(SAFTestObject.getOwnClassInfo());
      JDAO jdao = new JDAO(tx, mdao, "safPersistTest");
      test ( safDAO(tx, jdao, false).cmd_(tx, SAFBroadcastDAO.SAF_STORE_CMD) == mdao, "safPersist false stores in the MDAO");
      test ( safDAO(tx, jdao, true).cmd_(tx, SAFBroadcastDAO.SAF_STORE_CMD) == jdao, "safPersist true stores in the JDAO");

      MDAO bare = new MDAO(SAFTestObject.getOwnClassInfo());
      test ( safDAO(tx, bare, true).cmd_(tx, SAFBroadcastDAO.SAF_STORE_CMD) == bare, "safPersist true with no journal stores in the MDAO");

      test ( receive(tx, jdaoTarget(tx, "persisted", true), "persisted").find("persisted") != null, "safPersist true: received row is in the journal after replay");
      test ( receive(tx, jdaoTarget(tx, "memory", false), "memory").find("memory") == null, "safPersist false: received row is not in the journal");

      test ( receive(tx, unloadedTarget(tx, "unloadedPersisted", true), "unloadedPersisted").find("unloadedPersisted") != null, "unloaded, safPersist true: received row is in the journal after replay");
      test ( receive(tx, unloadedTarget(tx, "unloadedMemory", false), "unloadedMemory").find("unloadedMemory") == null, "unloaded, safPersist false: received row is not in the journal");
      `
    },
    {
      name: 'safDAO',
      args: 'X x, DAO delegate, boolean persist',
      type: 'DAO',
      javaCode: `
      return new SAFBroadcastDAO.Builder(x)
        .setSafPersist(persist)
        .setDelegate(delegate)
        .build();
      `
    },
    {
      name: 'jdaoTarget',
      args: 'X x, String id, boolean persist',
      type: 'DAO',
      javaCode: `
      return safDAO(x, new JDAO(x, SAFTestObject.getOwnClassInfo(), "safPersistTest_" + id), persist);
      `
    },
    {
      documentation: 'An unloadable EasyDAO with SAF, unloaded before the receiver writes to it.',
      name: 'unloadedTarget',
      args: 'X x, String id, boolean persist',
      type: 'DAO',
      javaCode: `
      CSpec cspec = new CSpec();
      cspec.setName("safPersistTest_" + id);
      EasyDAO easy = new EasyDAO.Builder(x.put(CSpec.class, cspec))
        .setAuthorize(false)
        .setRuler(false)
        .setOf(SAFTestObject.getOwnClassInfo())
        .setJournalType(JournalType.SINGLE_JOURNAL)
        .setJournalName("safPersistTest_" + id)
        .setUnloadable(true)
        .setSaf(true)
        .setSafPersist(persist)
        .build();
      easy.cmd(AbstractPartitionedDAO.UNLOAD_CMD);
      return easy;
      `
    },
    {
      documentation: 'Applies one forwarded put through the receiver, then returns a fresh replay of the target\'s journal.',
      name: 'receive',
      args: 'X x, DAO target, String id',
      type: 'DAO',
      javaCode: `
      X rx = x.put("safPersistTestDAO", target);

      SAFTestObject sto = new SAFTestObject();
      sto.setId(id);
      SAFEntry entry = new SAFEntry();
      entry.setCSpecName("safPersistTestDAO");
      entry.setDop(DOP.PUT);
      entry.setObject(sto);
      new SAFBroadcastReceiverDAO.Builder(rx).build().put_(rx, entry);

      test ( target.find(id) != null, "received row " + id + " is in the DAO");
      return new JDAO(x, SAFTestObject.getOwnClassInfo(), "safPersistTest_" + id);
      `
    }
  ]
});
