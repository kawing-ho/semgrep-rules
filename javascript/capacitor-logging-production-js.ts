import type { CapacitorConfig } from "@capacitor/cli";

const BadConfig: CapacitorConfig = { 
	appId: 'com.foo.bar',
	appName: 'Foobar App',
    // ruleid: capacitor-logging-production-js
	loggingBehavior: "production",
	server: {
		androidScheme: 'https',
    }
};

const GoodConfig: CapacitorConfig = { 
	appId: 'com.foo.bar',
	appName: 'Foobar App',
    // ok: capacitor-logging-production-js
	loggingBehavior: 'none',
	server: {
		androidScheme: 'https'
    }
};

/* Tests for JSON format */

// ruleid: capacitor-logging-production-js
const fakeJson1 = {"loggingBehavior": "production"}
// ruleid: capacitor-logging-production-js
const fakeJson2 = {"loggingBehavior": 'production'}
// ruleid: capacitor-logging-production-js
const fakeJson3 = {'loggingBehavior': "production"}
// ruleid: capacitor-logging-production-js
const fakeJson4 = {'loggingBehavior': 'production'}
// ok: capacitor-logging-production-js
const fakeJson5 = {"loggingBehavior": "none"}

export default BadConfig;
