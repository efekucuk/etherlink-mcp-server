# Etherlink MCP Server

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8+-3178C6)](https://www.typescriptlang.org/)
[![MCP](https://img.shields.io/badge/MCP-1.22.0+-blue)](https://modelcontextprotocol.io/)

A Model Context Protocol (MCP) server for **Etherlink** - an EVM-compatible Layer 2 blockchain built on Tezos. Forked from [mcpdotdirect/evm-mcp-server](https://github.com/mcpdotdirect/evm-mcp-server) with Etherlink networks pre-configured.

## Etherlink Networks

| Network | Chain ID | RPC Endpoint | Explorer |
|---------|----------|--------------|----------|
| **Mainnet** | 42793 | https://node.mainnet.etherlink.com | [explorer.etherlink.com](https://explorer.etherlink.com) |
| **Shadownet Testnet** | 127823 | https://node.shadownet.etherlink.com | [shadownet.explorer.etherlink.com](https://shadownet.explorer.etherlink.com) |

**Native Currency:** XTZ (18 decimals)

## Quick Start

### Install & Run

```bash
# Clone
git clone https://github.com/alfredkucuk/etherlink-mcp-server.git
cd etherlink-mcp-server

# Install dependencies
bun install

# Run the server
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

Use these network names in your queries:

- **Mainnet:** `etherlink`, `etherlink-mainnet`
- **Testnet:** `etherlink-shadownet`, `etherlink-testnet`, `shadownet`

## Features

All features from the base evm-mcp-server work with Etherlink:

- ✅ Check balances (native XTZ + ERC20 tokens)
- ✅ Send transactions
- ✅ Read/write smart contracts
- ✅ Token operations (ERC20, ERC721, ERC1155)
- ✅ Transaction history and receipts
- ✅ Gas estimation
- ✅ Block data access
- ✅ Debug tracing

## Etherlink-Specific Notes

### Differences from Ethereum

1. **Native Currency:** XTZ, not ETH
2. **No EIP-1559 fee market** (yet) - use legacy gas pricing
3. **Block hashes computed differently** - can't verify from header alone
4. **Rate limits:** Public RPC limited to 1000 requests/minute

### Supported Endpoints

Most standard Ethereum JSON-RPC methods are supported. Notable exceptions:
- `eth_subscribe` - experimental only
- Filter endpoints (`eth_newFilter`, etc.) - not supported

See [Etherlink endpoint support](https://docs.etherlink.com/building-on-etherlink/endpoint-support) for full details.

## Testing

Run the Etherlink-specific test suite:

```bash
bun test test/etherlink.test.ts
```

All 42 tests verify:
- Chain configurations match Etherlink docs
- Network name aliases work correctly
- Live RPC connectivity to both networks
- Balance, block, and transaction queries

## Testnet Faucet

Get testnet XTZ for development: https://shadownet.faucet.etherlink.com

## Resources

- [Etherlink Documentation](https://docs.etherlink.com/)
- [Etherlink Block Explorer](https://explorer.etherlink.com)
- [Shadownet Block Explorer](https://shadownet.explorer.etherlink.com)
- [Etherlink Governance](https://governance.etherlink.com)

## Credits

Forked from [mcpdotdirect/evm-mcp-server](https://github.com/mcpdotdirect/evm-mcp-server) - an excellent MCP server supporting 60+ EVM networks.

## License

MIT
