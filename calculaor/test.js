let calculation = localStorage.getItem('calculation') || '';

    function displayCalculation(calculation){
        document.querySelector('.live-values').innerHTML = calculation;
    }
        function updateCalculation(value){
            calculation += value;
            console.log(calculation);
            displayCalculation(calculation);
            localStorage.setItem('calculation', calculation);
        }

        function EvalCalculation(){
            calculation = eval(calculation);
            displayCalculation(calculation);
            localStorage.setItem('calculation', calculation);
        }

        function clearValue(){
            calculation = '';
            displayCalculation(calculation);
            localStorage.setItem('calculation', calculation);
        }

        