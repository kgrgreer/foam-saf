/**
 * @license
 * Copyright 2026 The FOAM Authors. All Rights Reserved.
 * http://www.apache.org/licenses/LICENSE-2.0
 */

foam.POM({
  name:'saf-persist',

  projects: [
    { name: "../saf/pom"}
  ],

  files: [
    { name: "../../src/foam/core/saf/EasyDAOSAFPersistRefines",  flags: "js|java" }
  ]
});
