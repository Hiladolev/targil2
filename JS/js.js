function create_card(singer) {
  const card = document.createElement("article");
  card.className = "gbox";
  const singer_name = document.createElement("h2");
  singer_name.textContent = singer.name;
  const singer_desc = document.createElement("p");
  singer_desc.textContent = singer.description;
  const singer_img = document.createElement("img");
  singer_img.src = singer.pic;
  singer_img.alt = singer.name;
  singer_img.height = 200;
  singer_img.width = 200;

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

//Display all singers on page load
show_cards(singers);

//adding event listener for all singers button
const all_singers = document.getElementById("all_singers");
all_singers.addEventListener("click", () => show_cards(singers));

//adding event listener for female singers button
const f_singers_btn = document.getElementById("female_singers");
f_singers_btn.addEventListener("click", () => display_female_singers(singers));
//filter and display female singers only
function display_female_singers(singers) {
  const f_singers = singers.filter((singer) => singer.gender == "female");
  show_cards(f_singers);
}

//adding event listener for male singers button
const m_singers_btn = document.getElementById("male_singers");
m_singers_btn.addEventListener("click", () => display_male_singers(singers));
//filter and display male singers only
function display_male_singers(singers) {
  const m_singers = singers.filter((singer) => singer.gender == "male");
  show_cards(m_singers);
}

//adding event listener for singers under 30 button
const under_30_btn = document.getElementById("under_30");
under_30_btn.addEventListener("click", () => display_singers_under_30(singers));
//filter and display singers under 30 only
function display_singers_under_30(singers) {
  const current_year = new Date().getFullYear();
  const under_30_singers = singers.filter(
    (singer) => current_year - singer.year < 30,
  );
  show_cards(under_30_singers);
}

//adding event listener for male singers above 30 button
const above_30_and_male_btn = document.getElementById("above_30_and_male");
above_30_and_male_btn.addEventListener("click", () =>
  display_male_singers_above_30(singers),
);
//filter and display male singers that are above 30
function display_male_singers_above_30(singers) {
  const current_year = new Date().getFullYear();
  const above_30_singers = singers.filter(
    (singer) => current_year - singer.year > 30,
  );
  display_male_singers(above_30_singers);
}

//adding event listener for female singers above 28 button
const above_28_and_female_btn = document.getElementById("above_28_and_female");
above_28_and_female_btn.addEventListener("click", () =>
  display_female_singers_above_28(singers),
);
//filter and display female singers that are above 28
function display_female_singers_above_28(singers) {
  const current_year = new Date().getFullYear();
  const above_28_singers = singers.filter(
    (singer) => current_year - singer.year > 28,
  );
  display_female_singers(above_28_singers);
}
