function mascara_telefone ()
        {
         
         var tel = document.getElementById("telefone").value
            console.log(tel)
          tel=tel.slice(0,14) 
            console.log(tel)
          document.getElementById("telefone").value=tel
     tel=document.getElementById("telefone").value.slice(0,10)
            console.log(tel)
           
            var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }

        function mascara_dinheiro_cifrao ()
        {
            var dinheiro_formatado = document.getElementById("dinheiro").value
            if (dinheiro_formatado[0]!="R")
            {
                if(dinheiro_formatado[0]!=undefined)
                {
                    document.getElementById("dinheiro").value="R$"+dinheiro_formatado[0];
                }
            }
    
            if (dinheiro_formatado[1]!="$")
            {
                if(dinheiro_formatado[1]!=undefined)
                {
                    document.getElementById("dinheiro").value=dinheiro_formatado[0]+"$"+dinheiro_formatado[1];
                }
            }
        }
        function mascara_dinheiro_virgula ()
        {
            var dinheiro_formatado = document.getElementById("dinheiro").value;

        
            if (dinheiro_formatado[dinheiro_formatado.length-3]!=",") 
            {
                
                if (dinheiro_formatado[dinheiro_formatado.length-2]==",") 
                {
                   
                    document.getElementById("dinheiro").value = dinheiro_formatado+"0";
                }
                else
                {
                    if (dinheiro_formatado[dinheiro_formatado.length-1]==",") 
                    {
                        document.getElementById("dinheiro").value = dinheiro_formatado+"00";
                    }
                    else
                    {
                        document.getElementById("dinheiro").value = dinheiro_formatado+",00";
                    }
                }

            }

        }

         
function moeda(z){
v = z.value;

v=v.replace(/\D/g,"") // permite digitar apenas numero
v=v.replace(/(\d{1})(\d{14})$/,"$1.$2") // coloca ponto antes dos ultimos digitos
v=v.replace(/(\d{1})(\d{11})$/,"$1.$2") // coloca ponto antes dos ultimos 11 digitos
v=v.replace(/(\d{1})(\d{8})$/,"$1.$2") // coloca ponto antes dos ultimos 8 digitos
v=v.replace(/(\d{1})(\d{5})$/,"$1.$2") // coloca ponto antes dos ultimos 5 digitos
v=v.replace(/(\d{1})(\d{1,2})$/,"$1,$2") // coloca virgula antes dos ultimos 2 digitos
z.value = v;
}


function mascara_cep()
        { var cep_formatado = document.getElementById("cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }       


       

        function mascara_cpf()
        { var cpf_formatado = document.getElementById("cpf").value
            if (cpf_formatado[3]!=".")
            {
                if (cpf_formatado[3]!=undefined)
                {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,3)+"."+cpf_formatado[3]
                }
            }
        
            if (cpf_formatado[7]!=".")
            {
                if(cpf_formatado[7]!=undefined)
                {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
                }
            }
            if (cpf_formatado[11]!="-")
                {
                    if(cpf_formatado[11]!=undefined)
                    {
                        document.getElementById("cpf").value=cpf_formatado.slice(0,11)+"-"+cpf_formatado[11]
                    }
                }
        }  


        function mascara_telefone ()
        {
           
            var telefone_formatado = document.getElementById("telefone").value
            if (telefone_formatado[0]!="(")
            {
                if(telefone_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+telefone_formatado[0];
                }
            }

            if (telefone_formatado[3]!=")")
            {
                if(telefone_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=telefone_formatado.slice(0,3)+")"+telefone_formatado[3]
                }
            }

            if (telefone_formatado[9]!="-")
            {
                if(telefone_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=telefone_formatado.slice(0,9)+"-"+telefone_formatado[9]
                }
            }
        }


        function mascara_cnpj()
        { var cnpj_formatado = document.getElementById("cnpj").value
            if (cnpj_formatado[2]!=".")
            {
                if (cnpj_formatado[2]!=undefined)
                {
                    document.getElementById("cnpj").value=cnpj_formatado.slice(0,2)+"."+cnpj_formatado[2]
                }
            }

            if (cnpj_formatado[6]!=".")
            {
                if(cnpj_formatado[6]!=undefined)
                {
                    document.getElementById("cnpj").value=cnpj_formatado.slice(0,6)+"."+cnpj_formatado[6]
                }
            }
            if (cnpj_formatado[10]!="/")
                {
                    if(cnpj_formatado[10]!=undefined)
                    {
                        document.getElementById("cnpj").value=cnpj_formatado.slice(0,10)+"/"+cnpj_formatado[10]
                    }
                }
                 if (cnpj_formatado[15]!="-")
            {
                if(cnpj_formatado[15]!=undefined)
                {
                    document.getElementById("cnpj").value=cnpj_formatado.slice(0,15)+"-"+cnpj_formatado[15]
                }
            }
         } 
         function mascara_codigo()
         {
            var codigo_formatado = document.getElementById("codigo").value
            if (codigo_formatado[2]!="_")
            {
                if (codigo_formatado[2]!=undefined)
                {
                    document.getElementById("codigo").value=codigo_formatado.slice(0,2)+"_"+codigo_formatado[2]
                }
            }

            if (codigo_formatado[5]!="/")
            {
                if(codigo_formatado[5]!=undefined)
                {
                    document.getElementById("codigo").value=codigo_formatado.slice(0,5)+"/"+codigo_formatado[5]
                }
            }

            if (codigo_formatado[11]!=".")
            {
                if(codigo_formatado[11]!=undefined)
                {
                    document.getElementById("codigo").value=codigo_formatado.slice(0,11)+"."+codigo_formatado[11]
                }
            }
         }