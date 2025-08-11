var arr = [
  {
    dp: "https://images.unsplash.com/photo-1508772382388-0b8fc7f7edb5?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://plus.unsplash.com/premium_photo-1673637205535-9d5f386bfb7a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    dp: "https://plus.unsplash.com/premium_photo-1686754185202-a7e3e68327ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGJpa2V8ZW58MHx8MHx8fDA%3D",
    story:
      "https://images.unsplash.com/photo-1743071441939-9ec2b3352b54?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1747285726386-2f321b64d84c?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://images.unsplash.com/photo-1741802872469-b404a312fa91?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1747415511965-d5074b343f83?q=80&w=1955&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://plus.unsplash.com/premium_photo-1734510247644-b14b136d219c?q=80&w=1984&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];
var storyain = document.querySelector("#storyain");
var clutter = "";
arr.forEach(function (elem, idx) {
  clutter += `<div class="story">
          <img id="${idx}" 
            src="${elem.dp}"  alt=""
          />
        </div>`;
});
document.querySelector("#storyain").innerHTML = clutter;
storyain.addEventListener("click", function (_dets) {
  document.querySelector("#full").style.display = "block";
  var idx = _dets.target.id;
  if (idx !== undefined && idx !== "" && arr[idx]) {
    document.querySelector("#full").style.backgroundImage = `url(${arr[idx].story})`;
  }
  setTimeout(function () {
    document.querySelector("#full").style.display = "none";
  }, 2000);
});
