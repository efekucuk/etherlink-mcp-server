# Etherlink MCP Server

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8+-3178C6)](https://www.typescriptlang.org/)
[![MCP](https://img.shields.io/badge/MCP-1.22.0+-blue)](https://modelcontextprotocol.io/)

A Model Context Protocol (MCP) server for **Etherlink** - an EVM-compatible Layer 2 blockchain built on Tezos.

## Networks

| Network | Chain ID | RPC Endpoint | Explorer |
|---------|----------|--------------|----------|
| **Mainnet** | 42793 | https://node.mainnet.etherlink.com | [explorer.etherlink.com](https://explorer.etherlink.com) |
| **Shadownet Testnet** | 127823 | https://node.shadownet.etherlink.com | [shadownet.explorer.etherlink.com](https://shadownet.explorer.etherlink.com) |

**Native Currency:** XTZ (18 decimals)

## Quick Start

### Install & Run

```bash
git clone https://github.com/efekucuk/etherlink-mcp-server.git
cd etherlink-mcp-server

bun install
bun run start
```

### Configure with Claude Desktop

Add to your Claude Desktop config (`~/.config/claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "etherlink": {
      "command": "bun",
      "args": ["run", "/path/to/etherlink-mcp-server/src/index.ts"],
      "env": {
        "EVM_PRIVATE_KEY": "your-private-key-here"
      }
    }
  }
}
```

### Network Aliases

- **Mainnet:** `etherlink`, `etherlink-mainnet`
- **Testnet:** `etherlink-shadownet`, `etherlink-testnet`, `shadownet`

## Features

- ✅ Check balances (native XTZ + ERC20 tokens)
- ✅ Send transactions
- ✅ Read/write smart contracts (automatic ABI fetching)
- ✅ Token operations (ERC20, ERC721, ERC1155)
- ✅ Transaction history and receipts
- ✅ Gas estimation
- ✅ Block data access
- ✅ Debug tracing

## Etherlink-Specific Notes

### Key Differences

1. **Native Currency:** XTZ (Tez), not ETH
2. **No EIP-1559 fee market** (yet) - use legacy gas pricing
3. **Block hashes computed differently** - can't verify from header alone
4. **Rate limits:** Public RPC limited to 1000 requests/minute

### Supported RPC Methods

Most standard JSON-RPC methods are supported. Notable exceptions:
- `eth_subscribe` - experimental only
- Filter endpoints (`eth_newFilter`, etc.) - not supported

See [Etherlink endpoint support](https://docs.etherlink.com/building-on-etherlink/endpoint-support) for full details.

## Testing

```bash
bun test test/etherlink.test.ts
```

42 tests verify chain configs, network aliases, and live RPC connectivity.

## Testnet Faucet

Get testnet XTZ: https://shadownet.faucet.etherlink.com

## Resources

- [Etherlink Documentation](https://docs.etherlink.com/)
- [Block Explorer](https://explorer.etherlink.com)
- [Shadownet Explorer](https://shadownet.explorer.etherlink.com)
- [Governance](https://governance.etherlink.com)

## License

MIT
