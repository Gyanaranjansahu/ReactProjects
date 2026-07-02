export default function usehook(){

    function a(){
        console.log("hii");
        
    }
    function b(a,b){
        console.log(a+b);
        
    }

    return {a,b}
}