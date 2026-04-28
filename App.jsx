import React from "react";
class App extends React.Component{
  constructor(props){
    super(props);
    this.state={};
  }
submitData(){
  var a = this.state.txt1;

  if(!a){
    this.setState({msg:"Please Enter Name"});
  
  }else{

  this.setState({msg:""});

  this.setState({msg1:"Name: " + a});}

  var k = this.state.txt2;
  if(!k){
    this.setState({msg6:"Please Enter Mobile Number"});
  }
  else if(!/^[0-9]+$/.test(k)){
    this.setState({msg6:"Please enter digits only"});
  }else{
    this.setState({msg6:"",msg2:"Mobile:" + k});
  
  }
  var b = this.state.gender;
  if(!b){
    this.setState({msg7:"Please select your gender"})
  }else{
  this.setState({msg7:"",msg3:"Gender: " + b});

  }

  var c = this.state.Hobby;
  if(!c){
    this.setState({msg8:"Please choose one option"})
  }else{
  this.setState({msg8:"",msg4:"Hobby: " + c});
  
  }

  var d = this.state.sem;
  
if(!d){
    this.setState({msg9:"Please select one "})
  }else{
  this.setState({msg9:"",msg5:"Sem: " + d})
  
}
}
  render(){
    return(
      <>
      Enter Name:<input type="text" onChange={(e)=>this.setState({txt1:e.target.value})}/>
      <div style={{color:"red"}}>
        <br />
  {this.state.msg}
</div>
      <br/>

      Enter Mobile:<input type="text" onChange={(e)=>this.setState({txt2:e.target.value})}/><br/><br/>
     <div style={{color:"red"}}>{this.state.msg6}   </div> 
  
      Gender:<input type="radio" value="Male" name="gender" onChange={(e)=>this.setState({gender:e.target.value})}/>Male
      <input type="radio" value="Female" name="gender" onChange={(e)=>this.setState({gender:e.target.value})}/>female <br/><br/>
      <div style={{color:"red"}}>{this.state.msg7} </div>

      Hobby:<select onChange={(e)=>this.setState({Hobby:e.target.value})}>
                <option value=" ">Select One</option>
                <option value="Dance" name="Hobby" >Dance</option>
                <option value="Singing" name="Hobby" >Singing</option>
                <option value="Writing" name="Hobby" >Writing</option>
                <option value="Painting" name="Hobby" >Painting</option>
            </select><br/><br/>
      <div style={{color:"red"}}>{this.state.msg8} </div>
      
      Semester:<input type="checkbox" value="sem1" name="sem" onChange={(e)=>this.setState({sem:e.target.value})}/>sem1 
               <input type="checkbox" value="sem2" name="sem" onChange={(e)=>this.setState({sem:e.target.value})}/>sem2
               <input type="checkbox" value="sem3" name="sem" onChange={(e)=>this.setState({sem:e.target.value})}/>sem3 
               <input type="checkbox" value="sem4" name="sem" onChange={(e)=>this.setState({sem:e.target.value})}/>sem4 
      <div style={{color:"red"}}>{this.state.msg9} </div>
     <br/><br/>

     <input type="button" value="Submit Data" onClick={this.submitData.bind(this)}/>
      
      <p>
        {this.state.msg1}<br/>
        {this.state.msg2}<br/>
        {this.state.msg3}<br/>
        {this.state.msg4}<br/>
        {this.state.msg5}
      </p>
      
      </>
    )
  }

}
export default App;