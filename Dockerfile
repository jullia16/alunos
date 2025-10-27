# Usa uma imagem base do Nginx (servidor web leve)
FROM nginx:alpine

# Define o diretório de trabalho dentro do container
WORKDIR /usr/share/nginx/html

# Remove arquivos HTML padrão do Nginx
RUN rm -rf ./*

# Copia todos os arquivos do seu projeto para o diretório do Nginx
COPY . .

# Expõe a porta 80 (onde o Nginx roda)
EXPOSE 80

# O comando padrão que o container vai executar (já vem configurado no Nginx)
CMD ["nginx", "-g", "daemon off;"]
