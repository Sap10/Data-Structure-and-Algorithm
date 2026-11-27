/**
 * Insertion sort : Let's assume the first element is sorted, while the remaining elements are unsorted. Then, compare each unsorted element with the sorted elements and insert it into the correct position to maintain the sorted order. 
 * 
 * @param {Array[]} arr
 * @returns {Array[]}
 * 
 */

function insertionSort(arr){
    let currentElement = arr[1];
    let previousIndex = 0;
    for(let i = 1; i < arr.length; i++){
        currentElement = arr[i];
        previousIndex = i - 1;
        while((currentElement < arr[previousIndex]) && previousIndex > -1){
            arr[previousIndex + 1] = arr[previousIndex];
            arr[previousIndex] = currentElement;
            previousIndex--;         
        }
    }
    return arr;
}

console.log(insertionSort([8, 3, 9, 4, 1, 0]));

/**
 * Time complexity : O(n^2)
 * 
 * Space complexity : O(1)
 * 
 */