function create_card(singer) {
  const card = document.createElement("article");
  card.ClassName = "gbox";
  const singer_name = document.createElement("h2");
  singer_name.textContent = singer.name;
  const singer_desc = document.createElement("p");
  singer_desc.textContent = singer.descripsion;
  const singer_img = document.createElement("img");
  singer_img.src = singer.pic;
  singer_img.alt = singer.name;
  singer_img.height = 200;
  singer_img.width = 200;
  /*const gender = document.getElementById("p");
    gender.textContent = (singer.gentar === "famale" ? "זמרת" : "זמר");*/

  card.append(singer_name, singer_desc, singer_img);

  return card;
}

function show_cards(singers_list) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";
  singers_list.forEach((singer) => {
    cards.appendChild(create_card(singer));
  });
}

show_cards(singers);
