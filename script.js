/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];


function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((i) => {
    if (i.profession == 'developer') {
      console.log(`id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`);
    }
  }
  )
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((i) => {
    if (i.profession === "developer") {
      console.log(`id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`);
    }
  }
  )
}

function addData() {
  //Write your code here, just console.log
  arr.push({
    id: 4, name: "Jack", age: "18", profession: "Singer"
  })
  arr.forEach((i) => console.log(`id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`))
}

function removeAdmin() {
  //Write your code here, just console.log
  arr.filter((i) => i.profession != 'admin')
  arr.map((i)=>{
    console.log(`id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`)
  })
}

function concatenateArray() {
  //Write your code here, just console.log
  let arr_2 = [
  { id: 5, name: "johns", age: "18", profession: "player" },
  { id: 6, name: "jackie", age: "20", profession: "teacher" },
  { id: 7, name: "karener", age: "19", profession: "singer" },
];
 arr = arr.concat(arr_2)
   arr.map((i)=>{
    console.log(`id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`)
  })
}


