let searchInput = document.querySelector("#inputName");
let searchbtn = document.querySelector("#search");
let tbody = document.querySelector("#tbody");

let get_data = "";
let get_All_flags = async () => {
  let url = await fetch("https://fakestoreapi.com/products");
  let data = await url.json();
  data.forEach((e) => {
    get_data += x(e);
  });
  tbody.innerHTML = get_data;
};

let x = (e) => {
  let { id, description } = e;
  let tags = `<tr><td>${id}</td><td>${description}</td></tr>`;
  return tags;
};

get_All_flags();

/*
let htmlcode = (e) => {
  let tags = `<div><p>id:${id}</p><p>description:${description}</p></div>`;
};

*/
