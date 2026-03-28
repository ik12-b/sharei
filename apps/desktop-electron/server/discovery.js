const mdns = require("multicast-dns")();

function startDiscovery({ port, hostname, name = "FileShare-Host" }) {
  const serviceType = "_fileshare._tcp.local";
  const instanceName = `${name}.${serviceType}`;

  mdns.on("query", (query) => {
    const isTarget = query.questions.some(
      (q) => q.type === "PTR" && q.name === serviceType
    );

    if (isTarget) {
      console.log(`[Discovery] Responding to query for ${serviceType}`);
      mdns.respond({
        answers: [
          {
            name: serviceType,
            type: "PTR",
            data: instanceName,
          },
          {
            name: instanceName,
            type: "SRV",
            data: {
              port: port,
              target: hostname || "localhost",
            },
          },
          {
            name: instanceName,
            type: "TXT",
            data: ["txtver=1", `name=${name}`],
          },
        ],
      });
    }
  });

  console.log(`[Discovery] Advertising ${instanceName} on port ${port}`);
}

module.exports = { startDiscovery };
