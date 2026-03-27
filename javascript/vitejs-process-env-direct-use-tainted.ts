import { defineConfig, loadEnv } from 'vite';  

export default defineConfig(({ mode }) => {
  return {
    define: {
    // ruleid: vitejs-process-env-direct-use
    "process.env": process.env
    }
  }
});

const goodConfig = defineConfig(({ mode }) => {
  const y = process.env;
  return {
    define: {
    // ok: vitejs-process-env-direct-use
    "process.env": {}
    }
  };
});

const taintedConfig = defineConfig(({ mode }) => {
  let p = process.env;
  return {
    define: {
    // ruleid: vitejs-process-env-direct-use
    "process.env": p
    }
  }
});

const doubleTaintedConfig = defineConfig(({ mode }) => {
  let p = process.env;
  var x = p;

  return {
    define: {
    // ruleid: vitejs-process-env-direct-use
    "process.env": x
    }
  }

});
