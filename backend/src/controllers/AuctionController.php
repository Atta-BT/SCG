<?php

namespace App\Controllers;

use App\Models\Auction;

class AuctionController
{
    public function getAuctionDetails($id)
    {
        // Fetch auction details by ID
        $auction = Auction::find($id);
        if ($auction) {
            return json_encode($auction);
        } else {
            http_response_code(404);
            return json_encode(['message' => 'Auction not found']);
        }
    }

    public function getAllAuctions()
    {
        // Fetch all auctions
        $auctions = Auction::all();
        return json_encode($auctions);
    }

    // Additional methods for handling auction-related requests can be added here
}