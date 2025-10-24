"use client"
import { useState } from "react";
import { NFTCard } from "./Component/nft-card/NFTCard";

export default function Home() {
  const [selectedNFT, setSelectedNFT] = useState(null);

  const handleNFTClick = (nft: any) => {
    console.log("NFT clicked:", nft);
    setSelectedNFT(nft);
  };

  const handleOwnerClick = (owner: any) => {
    console.log("Owner clicked:", owner);
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>
        <NFTCard
          nft={{
            id: "2",
            name: "Nishant NFT Art #21",
            description: "Exclusive digital asset",
            image:
              "https://ipfs.io/ipfs/QmRRPWG96cmgTn2qSzjwr2qvfNEuhunv6FNeMFGa9bx6mQ",
            owner: "0x2beF90BA8fe63F25E542027aA5F2d69B34235c33",
            collection: "Nishant’s Crypto Creations",
            tokenId: "21",
            contractAddress: "0x2beF90BA8fe63F25E542027aA5F2d69B34235c33",
            chainId: 1,
            attributes: [
              { trait_type: "Background", value: "Neon City" },
              { trait_type: "Fur", value: "Galaxy Pattern" },
              { trait_type: "Eyes", value: "Dreamy" },
              { trait_type: "Clothes", value: "Digital Armor" },
            ],
          }}
          variant="expanded"
          onOwnerClick={handleOwnerClick}
          onNFTClick={handleNFTClick}
        />
      </div>
      <div>
        Footer
      </div>
    </div>
  );
}
