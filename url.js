import {URL} from "url";
const u=new URL(
    'http://www.example.com:8080/'+
    'product/list?category=books'+
    '&sort=asc#section2'
);
console.log(u.protocol);
console.log(u.hostname);
console.log(u.port);
console.log(u.pathname);
console.log(u.hash);
u.searchParams.forEach((v,k)=>{
    console.log(k,'=',v);
});