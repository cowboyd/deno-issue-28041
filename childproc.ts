// this is a process that will exit when it receives SIGINT
const interval = setTimeout(() => {}, Math.pow(2, 30));

Deno.addSignalListener("SIGINT", () => {
  Deno.stderr.writeSync(new TextEncoder().encode("done\n"));
  clearInterval(interval);
});

console.log("running");
