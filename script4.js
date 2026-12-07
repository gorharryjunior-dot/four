
let members=JSON.parse(localStorage.getItem("members")||"[]");

function display(){
 document.getElementById("count").textContent=members.length;
 document.getElementById("members").innerHTML=members.map((m,i)=>`
 <tr><td>${m.name}</td><td>${m.phone}</td><td>${m.group}</td>
 <td><button onclick="removeMember(${i})">Delete</button></td></tr>
 `).join("");
}
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 members.push({
  name:document.getElementById("name").value,
  phone:document.getElementById("phone").value,
  group:document.getElementById("group").value
 });
 localStorage.setItem("members",JSON.stringify(members));
 e.target.reset();display();
});
function removeMember(i){
 members.splice(i,1);
 localStorage.setItem("members",JSON.stringify(members));
 display();
}
display();
