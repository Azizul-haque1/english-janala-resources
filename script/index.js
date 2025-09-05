const loadLessons = async () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  const res = await fetch(url);
  const json = await res.json();
  displayLesson(json.data);
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lessson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};

const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); //  remove all active class
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");
      displayLevelWord(data.data);
    });
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const wordDetails = await res.json();
  dislayWordDetail(wordDetails.data);
};
// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }
const dislayWordDetail = (word) => {
  console.log(word);
  const deatailsBox = document.getElementById("details-container");
  deatailsBox.innerHTML = `
                <div class="">
                    <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})</h2>
                </div>
                <div class="">
                    <h2 class="text-2xl font-bold">Meaning</h2>
                    <p class="font-bangla" >${word.meaning}</p>
                </div>
                <div class="">
                    <h2 class="text-2xl font-bold">Example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div class="space-y-2">
                    <h2 class="text-2xl font-bold">synonym</h2>
                    <span class="btn">Syn1</span>
                    <span class="btn">Syn1</span>
                    <span class="btn">Syn1</span>
                </div>  
  
  `;
  document.getElementById("word_modal").showModal();
};

const displayLevelWord = (words) => {
  // console.log(word);
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
        <div class="text-center col-span-full rounded-xl py-10 space-y-4 font-bangla">
         <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
        </div>
    
    `;
  }

  words.forEach((word) => {
    // console.log(word);

    const card = document.createElement("div");
    card.innerHTML = `
            <div class=" bg-white rounded-xl shadow-sm text-center py-7 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${
              word.word ? word.word : "শব্দ পাওয়া যায়নি"
            }</h2>
            <p class="font-medium  fontt-bangla">${
              word.meaning ? word.meaning : "অ‍র্থ পাওয়া যায়িন"
            } / ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় ন"
    } </p>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${
                  word.id
                })" class="btn bg-[#1A91FF10]  hover:bg-[#1A91FF80]"><i
                        class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91FF10]  hover:bg-[#1A91FF80]"><i
                class="fa-solid fa-volume-high"></i></button>
            </div>

        `;
    wordContainer.appendChild(card);
  });
};

const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  console.log(lessons);
  lessons.forEach((lesson) => {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
        
        <button id="lesson-btn-${lesson.level_no}"
         onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary  lessson-btn">
        <i class="fa-solid fa-book-open-reader"></i> Lesson  - ${lesson.level_no}</button>
        </div>
        
        `;

    levelContainer.appendChild(btnDiv);
  });
};

loadLessons();
