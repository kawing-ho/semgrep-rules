> [!NOTE]
> Inspiration taken from the **ToB [semgrep-rules](https://github.com/trailofbits/semgrep-rules)** repo. :bulb:

## Usage

Clone this repository, navigate to the root folder of your project, and run individual rules using the command below :

```shell
$ semgrep --config /path/to/semgrep-rules/semgreprule.yml
```

Rules with `taint` in the name make use of taint mode, and should be run with dataflow analysis enabled.
```shell
$ semgrep --config /path/to/semgrep-rules/semgreprule.yml --dataflow-traces
```

<details>
<summary>Dataflow tracing examples</summary>

| Web Playground view | CLI view |
| --- | --- |
| ![semgrep-playground](https://i.ibb.co/LXcjthyY/semgrep-playground.png) | ![cli-tracing](https://i.ibb.co/23h4bNZj/semgrep-cli.png)  

</details>

<br>

To run all rules from the cloned repository:

```shell
$ semgrep --config /path/to/semgrep-rules/ .
```

## Rules Index

### javascript

| ID                                                                                                  | Taint |                                          Playground                                          | Impact | Confidence | Description                                                                                                                    |
| --------------------------------------------------------------------------------------------------- | :---: | :------------------------------------------------------------------------------------------: | :----: | :--------: | ------------------------------------------------------------------------------------------------------------------------------ |
| [capacitor-logging-production-js.yaml](javascript/capacitor-logging-production-js.yaml)             |       |    [🛝🔗](https://semgrep.dev/playground/r/zdUALR8/rules.capacitor-logging-production-js)    |   🟧   |     🌗     | The `production` flag for `loggingBehavior` is misleading and will produce full logs to the browser or device log.             |
| [vitejs-process-env-direct-use.yaml](javascript/vitejs-process-env-direct-use.yaml)                 |       |     [🛝🔗](https://semgrep.dev/playground/r/X5Uw434/rules.vitejs-process-env-direct-use)     |   🟥   |     🌕     | Directly passing `process.env` to ViteJS is dangerous as backend environment variables may be leaked into frontend JS bundles. |
| [vitejs-process-env-direct-use-tainted.yaml](javascript/vitejs-process-env-direct-use-tainted.yaml) |  yes  | [🛝🔗](https://semgrep.dev/playground/r/WAUl7zo/rules.vitejs-process-env-direct-use-tainted) |   🟥   |     🌕     | Directly passing `process.env` to ViteJS is dangerous as backend environment variables may be leaked into frontend JS bundles. |
| [vitejs-loadenv-direct-use.yaml](javascript/vitejs-loadenv-direct-use.yaml) |   | [🛝🔗](https://semgrep.dev/playground/r/8GUq3Ae/rules.vitejs-loadenv-direct-use) |   🟥   |     🌕     | Directly passing `process.env` to ViteJS via an empty prefix `loadEnv` call matches all environment variables. This could potentially result in backend  environment variables being leaked into frontend JS bundles. |
| [vitejs-loadenv-direct-use-tainted.yaml](javascript/vitejs-loadenv-direct-use-tainted.yaml) | yes  | [🛝🔗](https://semgrep.dev/playground/r/2ZUQR3b/rules.vitejs-loadenv-direct-use-tainted) |   🟥   |     🌕     | Directly passing `process.env` to ViteJS via an empty prefix `loadEnv` call matches all environment variables. This could potentially result in backend  environment variables being leaked into frontend JS bundles. |
| [nextjs-auth0.yaml](javascript/nextjs-auth0.yaml) | yes | |   🟧  | 🌕 | Session information may be exposed within the frontend DOM via improper usage of props |

> [!IMPORTANT]
> Hopefully more stuff will get added later on!  :)

## Testing

To run tests, use either the Playground UI or local CLI ie:
```shell
$ semgrep --test --config test.yaml test.ts # for single files
```
