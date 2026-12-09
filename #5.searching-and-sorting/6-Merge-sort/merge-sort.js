/**
 * Merge Sort (Devide and conquer method)
 * https://leetcode.com/problems/sort-an-array/description/
 * We break the array into two dfferent array and then we are continue to break the array until the array until the array length become 1. After that we compare the eleement and merge them into an sorted array (in recursve way).
 * 
 */

/**
 * Function name: merge
 * Description: Merges two arrays into a single sorted array in ascending order. 
 * 
 * @param {Array} leftArray - The first sorted array.
 * @param {Array} rightArray - The second sorted array.
 * 
 * @returns {Array} A new array contaning all elements in asceding order.
 * 
 */

function merge(leftArray, rightArray){
    let i = 0; 
    let j = 0;
    let mrgeArray = [];
    while(leftArray.length > i && rightArray.length > j){
        if(leftArray[i] >= rightArray[j]){
            mrgeArray.push(rightArray[j]);
            j++;
        }else if(leftArray[i] <= rightArray[j]){
            mrgeArray.push(leftArray[i]);
            i++;
        }
    }
    //console.log(mrgeArray, 'test1');
    return [...mrgeArray, ...leftArray.slice(i), ...rightArray.slice(j)];
}

//console.log(merge([3,4,5], [0,1,2]));

/**
 * Function name: mergeSort
 * Descrption: We need to merge the provided two array.
 * 
 * @param {Array} arr - The array which need to sorted
 * 
 * @returns {Array} A new sorted array
 *   
 */

function mergeSort(arr){
    if(arr.length <= 1) return arr;
    let midIndex = Math.ceil(arr.length / 2);
    let leftArray = mergeSort(arr.slice(0,midIndex));
    let rightArray = mergeSort(arr.slice(midIndex));
    //console.log(leftArray, rightArray);
    return merge(leftArray, rightArray);
}

console.log(mergeSort([5,4,3,2,0,1]));

/**
 * Time complexty : O(n) + O(log^n) = O(nlog^n)
 * 
 * Space complexity : O(n)
 * 
 */