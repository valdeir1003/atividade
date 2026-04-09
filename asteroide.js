function Asteroide(context, imgExplosao) {
   this.context = context;
   this.imgExplosao = imgExplosao;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.rotacao = 0;
   this.velocidadeRotacao = 0;
   // Tamanho do asteroide
   this.raio = 22;
}
Asteroide.prototype = {
   atualizar: function() {
      this.y += this.velocidade * this.animacao.decorrido / 1000;
      this.rotacao += this.velocidadeRotacao * this.animacao.decorrido / 1000;

      // Remove ao sair da tela
      if (this.y > this.context.canvas.height + this.raio * 2) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      var ctx = this.context;
      var cx = this.x + this.raio;
      var cy = this.y + this.raio;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(this.rotacao);

      // Corpo do asteroide (polígono irregular)
      ctx.beginPath();
      var pontos = [
         {a: 0,   r: this.raio * 1.0},
         {a: 45,  r: this.raio * 0.75},
         {a: 90,  r: this.raio * 1.1},
         {a: 135, r: this.raio * 0.8},
         {a: 180, r: this.raio * 1.0},
         {a: 225, r: this.raio * 0.7},
         {a: 270, r: this.raio * 0.9},
         {a: 315, r: this.raio * 0.85}
      ];

      for (var i = 0; i < pontos.length; i++) {
         var rad = pontos[i].a * Math.PI / 180;
         var px = Math.cos(rad) * pontos[i].r;
         var py = Math.sin(rad) * pontos[i].r;
         if (i === 0) ctx.moveTo(px, py);
         else ctx.lineTo(px, py);
      }
      ctx.closePath();

      ctx.fillStyle = '#888';
      ctx.fill();
      ctx.strokeStyle = '#555';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Detalhes / crateras
      ctx.beginPath();
      ctx.arc(-7, -5, 5, 0, Math.PI * 2);
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(6, 8, 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
   },
   retangulosColisao: function() {
      return [
         {
            x: this.x + 5,
            y: this.y + 5,
            largura: this.raio * 2 - 10,
            altura: this.raio * 2 - 10
         }
      ];
   },
   colidiuCom: function(outro) {
      // Colide com tiro — leva 2 tiros para destruir
      if (outro instanceof Tiro) {
         this.animacao.excluirSprite(outro);
         this.colisor.excluirSprite(outro);

         // Incrementa contador de hits
         if (!this.hits) this.hits = 0;
         this.hits++;

         if (this.hits >= 2) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);

            var explosao = new Explosao(
               this.context, this.imgExplosao,
               this.x, this.y
            );
            this.animacao.novoSprite(explosao);
         } else {
            // Racha visual: reduz levemente e muda cor
            this.raio = 18;
         }
      }
   }
};