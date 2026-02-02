/**
 * Etherlink Integration Tests
 * Tests the Etherlink network configurations against live RPCs
 */

import { describe, test, expect, beforeAll } from 'bun:test';
import { createPublicClient, http, formatEther } from 'viem';
import { 
  etherlinkMainnet, 
  etherlinkShadownet, 
  chainMap, 
  networkNameMap, 
  rpcUrlMap,
  getChain,
  getRpcUrl,
  resolveChainId
} from '../src/core/chains';

// Expected values from Etherlink docs
const EXPECTED = {
  mainnet: {
    chainId: 42793,
    rpc: 'https://node.mainnet.etherlink.com',
    explorer: 'https://explorer.etherlink.com',
    symbol: 'XTZ',
    decimals: 18,
    name: 'Etherlink Mainnet'
  },
  testnet: {
    chainId: 127823,
    rpc: 'https://node.shadownet.etherlink.com',
    explorer: 'https://shadownet.explorer.etherlink.com',
    symbol: 'XTZ',
    decimals: 18,
    name: 'Etherlink Shadownet Testnet'
  }
};

describe('Etherlink Chain Definitions', () => {
  
  describe('Mainnet Configuration', () => {
    test('has correct chain ID', () => {
      expect(etherlinkMainnet.id).toBe(EXPECTED.mainnet.chainId);
    });

    test('has correct RPC URL', () => {
      expect(etherlinkMainnet.rpcUrls.default.http[0]).toBe(EXPECTED.mainnet.rpc);
    });

    test('has correct explorer URL', () => {
      expect(etherlinkMainnet.blockExplorers?.default.url).toBe(EXPECTED.mainnet.explorer);
    });

    test('has correct native currency', () => {
      expect(etherlinkMainnet.nativeCurrency.symbol).toBe(EXPECTED.mainnet.symbol);
      expect(etherlinkMainnet.nativeCurrency.decimals).toBe(EXPECTED.mainnet.decimals);
    });

    test('has correct network name', () => {
      expect(etherlinkMainnet.name).toBe(EXPECTED.mainnet.name);
    });
  });

  describe('Shadownet Testnet Configuration', () => {
    test('has correct chain ID', () => {
      expect(etherlinkShadownet.id).toBe(EXPECTED.testnet.chainId);
    });

    test('has correct RPC URL', () => {
      expect(etherlinkShadownet.rpcUrls.default.http[0]).toBe(EXPECTED.testnet.rpc);
    });

    test('has correct explorer URL', () => {
      expect(etherlinkShadownet.blockExplorers?.default.url).toBe(EXPECTED.testnet.explorer);
    });

    test('has correct native currency', () => {
      expect(etherlinkShadownet.nativeCurrency.symbol).toBe(EXPECTED.testnet.symbol);
      expect(etherlinkShadownet.nativeCurrency.decimals).toBe(EXPECTED.testnet.decimals);
    });

    test('is marked as testnet', () => {
      expect(etherlinkShadownet.testnet).toBe(true);
    });
  });
});

describe('Chain Maps', () => {
  
  describe('chainMap', () => {
    test('includes Etherlink mainnet', () => {
      expect(chainMap[42793]).toBeDefined();
      expect(chainMap[42793].id).toBe(42793);
    });

    test('includes Etherlink shadownet', () => {
      expect(chainMap[127823]).toBeDefined();
      expect(chainMap[127823].id).toBe(127823);
    });
  });

  describe('networkNameMap', () => {
    test('resolves "etherlink" to mainnet', () => {
      expect(networkNameMap['etherlink']).toBe(42793);
    });

    test('resolves "etherlink-mainnet" to mainnet', () => {
      expect(networkNameMap['etherlink-mainnet']).toBe(42793);
    });

    test('resolves "etherlink-shadownet" to testnet', () => {
      expect(networkNameMap['etherlink-shadownet']).toBe(127823);
    });

    test('resolves "etherlink-testnet" to testnet', () => {
      expect(networkNameMap['etherlink-testnet']).toBe(127823);
    });

    test('resolves "shadownet" to testnet', () => {
      expect(networkNameMap['shadownet']).toBe(127823);
    });
  });

  describe('rpcUrlMap', () => {
    test('has mainnet RPC', () => {
      expect(rpcUrlMap[42793]).toBe(EXPECTED.mainnet.rpc);
    });

    test('has testnet RPC', () => {
      expect(rpcUrlMap[127823]).toBe(EXPECTED.testnet.rpc);
    });
  });
});

describe('Helper Functions', () => {
  
  describe('resolveChainId', () => {
    test('resolves "etherlink" to 42793', () => {
      expect(resolveChainId('etherlink')).toBe(42793);
    });

    test('resolves "ETHERLINK" (case insensitive) to 42793', () => {
      expect(resolveChainId('ETHERLINK')).toBe(42793);
    });

    test('resolves "shadownet" to 127823', () => {
      expect(resolveChainId('shadownet')).toBe(127823);
    });

    test('passes through numeric chain ID', () => {
      expect(resolveChainId(42793)).toBe(42793);
    });
  });

  describe('getChain', () => {
    test('returns mainnet chain for "etherlink"', () => {
      const chain = getChain('etherlink');
      expect(chain.id).toBe(42793);
    });

    test('returns testnet chain for "shadownet"', () => {
      const chain = getChain('shadownet');
      expect(chain.id).toBe(127823);
    });

    test('returns mainnet chain for chain ID 42793', () => {
      const chain = getChain(42793);
      expect(chain.id).toBe(42793);
    });
  });

  describe('getRpcUrl', () => {
    test('returns mainnet RPC for "etherlink"', () => {
      expect(getRpcUrl('etherlink')).toBe(EXPECTED.mainnet.rpc);
    });

    test('returns testnet RPC for "shadownet"', () => {
      expect(getRpcUrl('shadownet')).toBe(EXPECTED.testnet.rpc);
    });

    test('returns mainnet RPC for chain ID 42793', () => {
      expect(getRpcUrl(42793)).toBe(EXPECTED.mainnet.rpc);
    });
  });
});

describe('Live RPC Tests', () => {
  
  describe('Mainnet RPC', () => {
    const client = createPublicClient({
      chain: etherlinkMainnet,
      transport: http(EXPECTED.mainnet.rpc),
    });

    test('returns correct chain ID', async () => {
      const chainId = await client.getChainId();
      expect(chainId).toBe(42793);
    });

    test('can fetch latest block number', async () => {
      const blockNumber = await client.getBlockNumber();
      expect(blockNumber).toBeGreaterThan(0n);
      console.log(`  Mainnet block: ${blockNumber}`);
    });

    test('can fetch block details', async () => {
      const block = await client.getBlock({ blockTag: 'latest' });
      expect(block).toBeDefined();
      expect(block.number).toBeGreaterThan(0n);
    });

    test('can fetch balance (null address)', async () => {
      const balance = await client.getBalance({
        address: '0x0000000000000000000000000000000000000000'
      });
      expect(balance).toBeGreaterThanOrEqual(0n);
    });

    test('can estimate gas', async () => {
      const gas = await client.estimateGas({
        to: '0x0000000000000000000000000000000000000000',
        value: 0n
      });
      expect(gas).toBeGreaterThan(0n);
    });
  });

  describe('Shadownet Testnet RPC', () => {
    const client = createPublicClient({
      chain: etherlinkShadownet,
      transport: http(EXPECTED.testnet.rpc),
    });

    test('returns correct chain ID', async () => {
      const chainId = await client.getChainId();
      expect(chainId).toBe(127823);
    });

    test('can fetch latest block number', async () => {
      const blockNumber = await client.getBlockNumber();
      expect(blockNumber).toBeGreaterThan(0n);
      console.log(`  Testnet block: ${blockNumber}`);
    });

    test('can fetch block details', async () => {
      const block = await client.getBlock({ blockTag: 'latest' });
      expect(block).toBeDefined();
      expect(block.number).toBeGreaterThan(0n);
    });

    test('can fetch balance (null address)', async () => {
      const balance = await client.getBalance({
        address: '0x0000000000000000000000000000000000000000'
      });
      expect(balance).toBeGreaterThanOrEqual(0n);
    });
  });
});

describe('Documentation Compliance', () => {
  // These tests verify our implementation matches Etherlink docs exactly
  
  test('Mainnet uses correct RPC from docs', () => {
    // From: https://docs.etherlink.com/get-started/network-information
    expect(etherlinkMainnet.rpcUrls.default.http[0]).toBe('https://node.mainnet.etherlink.com');
  });

  test('Testnet uses correct RPC from docs', () => {
    // From: https://docs.etherlink.com/get-started/network-information
    expect(etherlinkShadownet.rpcUrls.default.http[0]).toBe('https://node.shadownet.etherlink.com');
  });

  test('Uses XTZ as native currency symbol (not ETH)', () => {
    // Etherlink uses Tez (XTZ) not ETH
    expect(etherlinkMainnet.nativeCurrency.symbol).toBe('XTZ');
    expect(etherlinkShadownet.nativeCurrency.symbol).toBe('XTZ');
  });

  test('Uses 18 decimals for native currency', () => {
    // From docs: "Native token decimals: 18"
    expect(etherlinkMainnet.nativeCurrency.decimals).toBe(18);
    expect(etherlinkShadownet.nativeCurrency.decimals).toBe(18);
  });
});
