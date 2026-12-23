class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        freq= {}
        for num in nums:
            if num not in freq :
                freq[num] = 1
            else :
                freq[num]=freq[num] +1


       

        arr = sorted(freq, key=freq.get, reverse=True)
        return arr[0:k]
        