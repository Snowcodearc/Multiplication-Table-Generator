function TableGenerate() {
    let inp1= Number(document.getElementById('input1').value);
    let inp2= Number(document.getElementById('input2').value);
    let resultDisplay= document.getElementById('GenerateBox');

    if(inp1 < inp2){
      resultDisplay.innerHTML = "";
      for(let i=inp1; i<=inp2; i++){
        const div= document.createElement('div');
        console.log(div);
            
        for(let j=1; j<=12; j++){
        div.innerHTML +=`${i} *${j} = ${i * j}<br>`;
        }
        resultDisplay.appendChild(div)
      }
    } else{
      alert(`Error`);
    }    
}
  
