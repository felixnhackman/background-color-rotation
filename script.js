var num = 1;

function ChangeColors(){
    var colors = ["red","yellow","blue","green","orange","lime","cyan"]

    document.getElementsByTagName("body")[0].
    style.background = colors[num++];

    if (num > colors.length)
        num = 0;

    }
    



    