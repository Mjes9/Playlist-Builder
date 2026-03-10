console.log("Connected.")

const playlist = ["The Vulture and the Void", "No Surprises", "Bohemian Rhapsody", "Obedient Shape"];
alert (playlist.join("\n"));

const newsong = prompt("Enter a song name: ")
playlist.push(newsong);
alert(playlist.join("\n"));
playlist.pop();
alert(playlist.join("\n"));

const songsearch = prompt("Search for a song: ")
if (playlist.includes(songsearch) === true) {
    alert(songsearch + " is in this playlist.")
}
else {
    alert(songsearch + " is not in this playlist.")
}

const remove = prompt("Enter a song name to remove: ");
const index = playlist.indexOf(remove);
if (index > -1) {
    playlist.splice(index, 1);
    alert("Removed " + remove + ".");
}
else {
    alert(remove + " not found.")
}
alert(playlist.join("\n"));