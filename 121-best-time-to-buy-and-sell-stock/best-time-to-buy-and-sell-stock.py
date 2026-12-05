class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min =  prices[0]
        maxprofit = 0
        for i in range (len(prices)) :
            # new min value checking
            if prices[i] < min :
                min = prices[i]


            # new maxprofit checking 
            if prices[i] - min > maxprofit : 
                maxprofit = prices[i] - min
                
        
        return maxprofit