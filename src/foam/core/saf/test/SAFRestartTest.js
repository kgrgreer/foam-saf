/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.CLASS({
  package: 'foam.core.saf.test',
  name: 'SAFRestartTestSAF',
  extends: 'foam.core.saf.SAFDAO',

  documentation: 'Records what initialize forwards instead of handing it to SAFManager.',

  javaImports: [
    'foam.core.saf.SAFEntry',
    'foam.core.saf.SAFManager'
  ],

  properties: [
    {
      class: 'Int',
      name: 'forwarded'
    }
  ],

  methods: [
    {
      name: 'forward',
      javaCode: 'setForwarded(getForwarded() + 1);'
    }
  ]
});

foam.CLASS({
  package: 'foam.core.saf.test',
  name: 'SAFRestartTest',
  extends: 'foam.core.test.Test',

  documentation: `Entries a SAF stored before a restart are read back and
forwarded by initialize, with Storage set to the read-only ResourceStorage a
jar build uses.`,

  javaImports: [
    'foam.core.fs.FileSystemStorage',
    'foam.core.fs.ResourceStorage',
    'foam.core.fs.Storage',
    'foam.core.saf.SAFEntry',
    'foam.core.saf.SAFFileJournal',
    'foam.dao.DOP',
    'foam.dao.NullDAO',
    'foam.lang.X',
    'java.io.File'
  ],

  methods: [
    {
      name: 'runTest',
      javaCode: `
      String root = System.getProperty("java.io.tmpdir") + File.separator + "safRestartTest_" + System.nanoTime();
      String dir  = root + File.separator + "journals";
      new File(dir).mkdirs();
      new File(root, "saf").mkdirs();
      FileSystemStorage fs = new FileSystemStorage(dir);
      X tx = x.put(FileSystemStorage.class, fs).put(Storage.class, new ResourceStorage("journals"));

      SAFRestartTestSAF before = new SAFRestartTestSAF.Builder(tx).setId("restartTest").setFileName("restartTest").build();
      SAFFileJournal journal = before.createWriteJournal("restartTest.0");
      NullDAO dao = new NullDAO(tx, SAFEntry.getOwnClassInfo());
      for ( int i = 1 ; i <= 2 ; i++ ) {
        SAFTestObject sto = new SAFTestObject();
        sto.setId("restart" + i);
        SAFEntry entry = new SAFEntry();
        entry.setIndex(i);
        entry.setCreated(new java.util.Date());
        entry.setCSpecName("safTestObjectDAO");
        entry.setDop(DOP.PUT);
        entry.setObject(sto);
        journal.put(tx, "", dao, entry);
      }

      SAFRestartTestSAF after = new SAFRestartTestSAF.Builder(tx).setId("restartTest").setFileName("restartTest").build();
      after.initialize(tx);
      test ( after.getOnHold() == 2, "both stored entries are read back after a restart: " + after.getOnHold());
      test ( after.getForwarded() == 1, "the first entry is forwarded: " + after.getForwarded());
      `
    }
  ]
});
