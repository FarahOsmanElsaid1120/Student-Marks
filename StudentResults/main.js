//console.log("student")
function calculateResult(){
    const fname= document.getElementById('fname').value.trim()
    const lname= document.getElementById('lname').value.trim()
    const email= document.getElementById('email').value.trim()
    const phone= document.getElementById('phone').value.trim()
     console.log(fname, lname, email, phone)

      const math= parseFloat(document.getElementById('math').value)
    const science= parseFloat (document.getElementById('science').value)
    const english=parseFloat (document.getElementById('english').value)
      console.log(math, science, english)

      const total= math+science+english
      console.log(total)
      const percentage=( (total/300)*100).toFixed(2)
      console.log(percentage)
      const cgpa= (percentage/9.5).toFixed(2);
      console.log(cgpa)

      let grade=""
      if(percentage>=90){
        grade="A+"}
      else if( percentage>=80){
        grade="A"}
      else if( percentage>=70){
        grade="B" }
      else if( percentage>=60){
        grade="C"}
      else if( percentage>=50){
        grade="D"}
      else {
        grade="F"}

        let badge=""
        if(grade=="A+"){
            badge="Excellent 🏆"
        }
          else if(grade=="A" || grade=="B" ){
            badge="Good Job 🎊" }

            else if(grade=="C" || grade=="D" ){
            badge="Good Efforts 👏" }
        
            else if(grade=="F" ){
            badge="Keep improving 🙃" }

            console.log(badge,grade)

           document.getElementById("result").innerHTML = `
            <h3>Student Result</h3>
            <p><strong>Name:</strong>${fname} ${lname}</p>
            <p><strong>Email:</strong>:${email}</p>
            <p><strong>Phone:</strong>${phone}</p>
            <br>
            <p> <strong>Total Marks:</strong> ${total}/300<p>
            <p><strong>Percentage:</strong>${percentage}%</p>
            <p><strong>Cgpa:</strong>${cgpa}</p>
            <p><strong>Grade:</strong>${grade}</p>
            <p><strong>Badge:</strong>${badge}</p>
            <progress id="progressBar" value=${percentage} max="100"></progress> 
            `;

            document.getElementById("fname").value = "";
            document.getElementById("lname").value = "";
            document.getElementById("email").value = "";
            document.getElementById("phone").value = "";
            document.getElementById("math").value = "";
            document.getElementById("science").value = "";
            document.getElementById("english").value = "";
            document.getElementById("progressBar").value = percentage;
   }