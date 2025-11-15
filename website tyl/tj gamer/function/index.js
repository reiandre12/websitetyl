   function goto(page, id) 
    {
      // set a flag that this ID/button was clicked
      sessionStorage.setItem('accessedSecret', id);
      window.location.href = page;
    }