/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMonotonic = function(nums) {
    let asc;
    console.log(nums.length)
    for(let i =0 ;i<nums.length;i++){
        if(nums[i]==nums[i+1]){
            continue
        }
        if(nums[i]<nums[i+1]){
            asc = true
            break;
        }
    }
    if(asc){
        for(let j =0 ; j<nums.length-1;j++){
            if(nums[j]>nums[j+1]){
                return false
            }
        }
    }else{
        for(let j =0 ; j<nums.length-1;j++){
            if(nums[j]<nums[j+1]){
                return false
            }
        }
    }
    return true
};