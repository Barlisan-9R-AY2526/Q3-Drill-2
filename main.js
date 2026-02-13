function getArea(){
            let base1 = Number(document.getElementById('base').value);
            let height1 = Number(document.getElementById('height').value);
            let area1 = (base1 * height1)/2;

            document.getElementById('area1').value = area1;
}