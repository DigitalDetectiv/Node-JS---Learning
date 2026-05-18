# BACKEND Basics
This contains all the logical design that goes behind the scenes to amke a web application work.


CONSISTS OF 
##          SERVER    
     a computer that has the hardware and all sorts to compute

     recieves and sends requests and responds




##          APPLICATION

        contains all the logic runs on the server
        
        logic that processes all the requests and decides the response

        for the web app to function

        eg. if you see 404 then the server tells an invalid status code 
        as it doesnt know what to respond to ti

##          DATABASE
            store and retrieve user data and information

            persistent storagea 

            even the derver is shut down we wont loose the data as it is saved;



#### Web app Functionality
        lOGIN

        FRONT END ---EMAIL AND pass wrd ----> rewuestst the server -----> send to application(login.js -->fetched the password fromt he db and compares returns true or false)--->to the server -----> server(send Home.html if true and login.html for false) ---> response to the front... 


        everything in the backend i.e. Server, app(logic) and the database works else where and is the BACKEN


###### only front end

until now
    bits of html gets requested from server(our computer if we have stored it locally)

    server returns that html files which gets rendered on the browser (html, css, js)
    
    eg
    github.io becomes the server to store

## TECHNICAL STACKS 
### Front-end
Html, Css, JS, REACT, VUE, ANGUALR (JS frameworks)

### Back-end 
Java(Java Spring Framework), RUBY(Rails), PHP(Laravel, Cake), C#(ASP.NET rom microsoft), PYTHON(Flask and Django), JS(Nodejs)

FRAMEWORKS - 

use 
stack Ooverfalow
systemFault
learnenough.com

### Kernel and Shell
- kernel is the inner layer - * THE ACTUAL PROGRAM * that interacts with the hardware resources (operating system)
- shell is the USER INTERFACE that we use to interact with the program and in turn the hardware.
        - GUI Graphical User Interface
        - CLI command Line Interface

### Bash
- bash is Bourne Again Shell
- Unix like and unix based system CLI


### Commands
- cd Change Directory ; cd ~ takes you to root
     - cd Documents/Learn/Languages to get into a file
     - .. parent folder
     - use ALT if needed to take cursor between
     - cntrl + A            to the beginning
     - ctrl + E               to the end
     - ctrl + U               CLEAR THE ENTIRE LINE

- pwd              print workign director


- mkdir            Make Directory
- ls               list 
-ls -a             list hidden 

- touch <name-of-file>.fileExtension    create file
- start ini Windows to open in the application

- code Text2.txt          open in VSCODE

-rm    remove files

-rm *       remove every file with * as the wildcard
- rm -r DirectoryName/     remove every file and folder in that folder

- rm -rf  remove with force


/* hilarious mistake to avoid  sudo rm -rf --no-preserve-root    sudo is SuperUsersDo  andit wipes awau your hardisk or an entire server compeltely


telling with greater power  comes greater responsibilities

*/


