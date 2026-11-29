/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getConcatenation = function(nums) {
    console.log(nums.length)
    let x = nums.length
    for(let i = 0 ; i<x ; i ++){
        nums[nums.length] = nums[i]
    }

    console.log(nums)
    return nums
    
};