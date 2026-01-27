"use client"
import { ethers } from "ethers"

export async function connectWallet() {
  if (!(window as any).ethereum) throw new Error("No Ethereum provider")
  const provider = new ethers.BrowserProvider((window as any).ethereum)
  await provider.send("eth_requestAccounts", [])
  const signer = await provider.getSigner()
  const address = await signer.getAddress()
  return { provider, signer, address }
}

export async function checkERC721Ownership(contractAddress: string, owner: string) {
  try {
    const provider = new ethers.JsonRpcProvider()
    const abi = ["function balanceOf(address) view returns (uint256)"]
    const contract = new ethers.Contract(contractAddress, abi, provider)
    const balance = await contract.balanceOf(owner)
    return BigInt(balance.toString()) > 0n
  } catch (e) {
    console.error(e)
    return false
  }
}

export function shortAddress(addr: string) {
  return addr ? `${addr.slice(0,6)}...${addr.slice(-4)}` : addr
}
