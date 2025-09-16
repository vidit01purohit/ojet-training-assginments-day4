define(['../accUtils',"knockout","ojs/ojinputtext","ojs/ojbutton","ojs/ojformlayout"],
 function(accUtils,ko) {
    function Assignment3ViewModel() {
      var self=this;
      self.name=ko.observable("");
      self.email=ko.observable("");
      self.submitHandler=()=>{
        if(self.name()==null || self.name()=="" || self.email()==null || self.email()=="")
        {
          alert("Please fill both the fields");
        }
        else{
          alert("Hello "+self.name()+", your email is "+self.email());
          self.name("");
          self.email("");
        }
      }
      self.evaluateDisabled=ko.pureComputed(()=>{
        return (self.name()==null || self.name()=="" || self.email()==null || self.email()=="");
      });
    }
    return Assignment3ViewModel;
  }
);
