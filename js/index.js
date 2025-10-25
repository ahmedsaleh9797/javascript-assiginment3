var bookmarknameinput = document.getElementById("bookmarkname");
var websiteinput = document.getElementById("website");
var bookmarkcontainer = document.getElementById("bookmarkcontainer");



var bookmarklist = [];



function addbookmark() {

  var bookmark = {

    name: bookmarknameinput.value,
    url: websiteinput.value,



  };

  bookmarklist.push(bookmark);
  displaybookmark(bookmarklist.length - 1);






}

function displaybookmark(index) {

  var bookmarkTableMarkup = `

      <thead class="table-white">
        <tr>
          <th>index= ${index + 1}</th>
          <th>Website Name: ${bookmarklist[index].name}</th>
          <th>  <a href=" ${bookmarklist[index].url}"target="_blank" class="btn btn-success">Visit</a></th>
          <th> <button class="btn btn-danger btn-sm" onclick="deleteBookmark(${index})">Delete</button></th>
        </tr>
      </thead>
      <tbody id="tableBody">
       
      </tbody>


`
  bookmarkcontainer.innerHTML += bookmarkTableMarkup;







}
function deleteBookmark(index) {
  bookmarklist.splice(index, 1);
  localStorage.setItem("  bookmarklist", JSON.stringify(bookmarklist));
  bookmarkcontainer.innerHTML = "";
  displaybookmark();
}