---
layout: post
title: "Com es resol el model logístic"
description: "De l'EDO de Verhulst a la solució explícita, pas a pas: separació de variables, fraccions simples, estudi de la solució segons N₀ i què canvia quan r és negatiu."
author: Jordi Villà-Freixa
permalink: /blog/model-logistic/
---

El model de Malthus, $$N' = rN$$, descriu bé les primeres hores d'un cultiu, però no pot explicar que la població s'aturi. Verhulst (1838) va suposar que la taxa de creixement per càpita, $$N'/N$$, no és constant: baixa linealment des de $$r$$, quan $$N = 0$$, fins a 0, quan $$N = K$$. Això dona el **model logístic**:

$$
N' = rN\left(1 - \frac{N}{K}\right) = rN - \frac{r}{K}N^2 ,
$$

on $$r > 0$$ és la taxa de creixement a densitat baixa i $$K > 0$$ és la **capacitat de càrrega**. El segon terme, $$-\frac{r}{K}N^2$$, representa la competència entre individus.

En aquesta entrada el resolem sencer: primer sense resoldre'l (equilibris), després explícitament, i finalment estudiem què fa la solució per a cada valor inicial $$N_0$$, també amb $$r < 0$$. Al final hi ha un gràfic interactiu per jugar-hi.

## 1. Abans de resoldre: equilibris i estabilitat

L'EDO és autònoma, $$N' = g(N)$$ amb $$g(N) = rN(1 - N/K)$$. Els **equilibris** són els zeros de $$g$$:

$$
g(N) = 0 \iff N^* = 0 \quad\text{o}\quad N^* = K .
$$

Per classificar-los mirem el signe de $$g'(N) = r\left(1 - \frac{2N}{K}\right)$$:

- $$g'(0) = r > 0$$: l'equilibri $$N^* = 0$$ és **inestable**.
- $$g'(K) = -r < 0$$: l'equilibri $$N^* = K$$ és **estable**.

La gràfica de $$g$$ és una paràbola amb el màxim a $$N = K/2$$, on $$g(K/2) = rK/4$$. Per tant, la població creix més de pressa quan és la meitat de la capacitat de càrrega. Això ja ens diu on hi haurà el punt d'inflexió de la solució, abans de calcular-la.

## 2. Separació de variables

Escrivim $$N' = \frac{dN}{dt}$$ i separem (suposant $$N \neq 0$$ i $$N \neq K$$, que són justament els equilibris):

$$
\frac{dN}{N\left(1 - \frac{N}{K}\right)} = r\,dt
\quad\Longleftrightarrow\quad
\frac{K\,dN}{N(K - N)} = r\,dt .
$$

### Fraccions simples

Busquem $$A$$ i $$B$$ tals que

$$
\frac{K}{N(K-N)} = \frac{A}{N} + \frac{B}{K-N}
\quad\Longrightarrow\quad
K = A(K - N) + BN .
$$

Amb $$N = 0$$ surt $$K = AK$$, és a dir, $$A = 1$$. Amb $$N = K$$ surt $$K = BK$$, és a dir, $$B = 1$$. Per tant:

$$
\frac{K}{N(K-N)} = \frac{1}{N} + \frac{1}{K-N} .
$$

### Integració

$$
\int \left(\frac{1}{N} + \frac{1}{K-N}\right) dN = \int r\,dt
\quad\Longrightarrow\quad
\ln\lvert N\rvert - \ln\lvert K - N\rvert = rt + c .
$$

Compte amb el signe del segon terme: la derivada de $$K - N$$ respecte de $$N$$ és $$-1$$, i per això $$\int \frac{dN}{K-N} = -\ln\lvert K-N\rvert$$. Ajuntant els logaritmes:

$$
\ln\left\lvert\frac{K - N}{N}\right\rvert = -rt - c .
$$

### Aïllar N

Prenem exponencials. El valor absolut i la constant $$e^{-c}$$ s'absorbeixen en una sola constant $$C$$, que pot ser positiva o negativa:

$$
\frac{K - N}{N} = C e^{-rt}
\quad\Longrightarrow\quad
\frac{K}{N} = 1 + Ce^{-rt}
\quad\Longrightarrow\quad
\boxed{\,N(t) = \frac{K}{1 + Ce^{-rt}}\,} .
$$

### Condició inicial

A $$t = 0$$: $$N_0 = \frac{K}{1 + C}$$, i per tant

$$
C = \frac{K - N_0}{N_0} .
$$

<div class="callout" markdown="1">
**Les dues solucions que s'han perdut.** En dividir per $$N(K - N)$$ hem descartat $$N = 0$$ i $$N = K$$. Totes dues són solucions de l'EDO (són els equilibris). $$N = K$$ correspon a $$C = 0$$, però $$N = 0$$ no surt de la fórmula per a cap valor de $$C$$: s'ha d'afegir a part.
</div>

## 3. Com és la solució segons N₀ (r > 0)

Tot depèn del signe de $$C = \frac{K - N_0}{N_0}$$, perquè el denominador $$1 + Ce^{-rt}$$ només es pot anul·lar si $$C < 0$$.

**Cas $$0 < N_0 < K$$ ($$C > 0$$).** El denominador és sempre positiu, així que el **domini és $$\mathbb{R}$$**. Hi ha dues asímptotes horitzontals:

$$
\lim_{t\to+\infty} N(t) = K, \qquad \lim_{t\to-\infty} N(t) = 0 .
$$

La solució és creixent i té forma d'**S**. El punt d'inflexió és a $$N = K/2$$:

$$
1 + Ce^{-rt} = 2 \iff e^{-rt} = \frac{1}{C} \iff t_{\text{inf}} = \frac{\ln C}{r} .
$$

Si $$N_0 < K/2$$, aleshores $$C > 1$$ i la inflexió és al futur ($$t_{\text{inf}} > 0$$). Si $$N_0 \geq K/2$$, ja ha passat. Abans de la inflexió $$N'' > 0$$ (còncava, ∪) i després $$N'' < 0$$ (convexa, ∩); es veu derivant l'EDO: $$N'' = r\left(1 - \frac{2N}{K}\right)N'$$.

**Cas $$N_0 > K$$ ($$-1 < C < 0$$).** Ara el denominador s'anul·la quan

$$
1 + Ce^{-rt} = 0 \iff e^{-rt} = -\frac{1}{C} \iff t_1 = \frac{\ln(-C)}{r} = \frac{1}{r}\ln\frac{N_0 - K}{N_0} .
$$

Com que $$0 < -C < 1$$, el logaritme és negatiu i $$t_1 < 0$$: hi ha una **asímptota vertical al passat**. El domini que conté $$t = 0$$ és $$(t_1, +\infty)$$, i la solució hi és decreixent i tendeix a $$K$$. Si anem enrere en el temps, la població hauria estat infinita a $$t_1$$. Matemàticament hi ha una altra branca a l'esquerra de $$t_1$$, però hi pren valors negatius i no té sentit biològic.

**Casos $$N_0 = 0$$ i $$N_0 = K$$.** Són els equilibris: la solució és constant.

## 4. Què canvia si r < 0

Si $$r < 0$$, la fórmula és la mateixa, però canviar $$r$$ per $$-r$$ és el mateix que canviar $$t$$ per $$-t$$: **la gràfica és la mateixa però reflectida respecte de l'eix vertical**. Hi ha tres conseqüències:

1. **L'estabilitat s'inverteix.** Ara $$g'(0) = r < 0$$, i per tant $$N = 0$$ és estable. En canvi, $$g'(K) = -r > 0$$, i $$N = K$$ és inestable.
2. **Si $$0 < N_0 < K$$, la població s'extingeix.** El domini continua sent $$\mathbb{R}$$, però ara $$N(t) \to 0$$ quan $$t \to +\infty$$, i $$K$$ és el valor cap al qual tendeix *al passat*.
3. **Si $$N_0 > K$$, la població explota en temps finit.** L'asímptota $$t_1 = \frac{\ln(-C)}{r}$$ té ara un numerador negatiu i un denominador negatiu, i per tant és **positiva**: el que abans passava al passat ara passa al futur. El domini és $$(-\infty, t_1)$$ i $$N(t) \to +\infty$$ quan $$t \to t_1^-$$.

## 5. Gràfic interactiu

Mou $$N_0$$ amb el control lliscant (o prem *Anima*) i canvia el signe de $$r$$. Aquí $$K = 100$$. El punt taronja és la condició inicial, $$N(0) = N_0$$. La línia vermella és l'asímptota vertical $$t_1$$, quan n'hi ha, i el traç puntejat és la branca de la solució amb $$N < 0$$, que no té sentit biològic.

<div class="logistic-explorer" data-r="1" data-n0="20"></div>
<script defer src="{{ '/assets/js/logistic-explorer.js' | relative_url }}"></script>

Fixa-t'hi en:

- amb $$r = 1$$ i $$N_0 < 50$$, la inflexió (on la corba passa per $$N = 50$$) és a la dreta de $$t = 0$$; amb $$50 < N_0 < 100$$, és a l'esquerra;
- amb $$r = 1$$ i $$N_0 > 100$$, l'asímptota vermella apareix a $$t < 0$$ i s'acosta a $$t = 0$$ com més gran és $$N_0$$;
- amb $$r = -1$$, tot es reflecteix: la corba en S es converteix en una extinció, i l'asímptota passa al futur.

## 6. De la solució a una recta: ajust a dades reals

L'expressió que hem trobat abans d'aïllar $$N$$ és molt útil per ajustar el model a dades. Si $$K$$ és conegut, prenent logaritmes de $$\frac{K - N}{N} = Ce^{-rt}$$ obtenim

$$
\underbrace{\ln\frac{K - N}{N}}_{Y} = \underbrace{\ln C}_{a} + \underbrace{(-r)}_{b}\,\underbrace{t}_{X} ,
$$

una recta $$Y = a + bX$$. Amb les dades clàssiques del cultiu de llevat de Carlson (1913), que va reproduir Pearl (1927), i $$K = 665$$, el primer punt és $$t = 0$$, $$N = 9{,}6$$, i dona $$Y = \ln\frac{655{,}4}{9{,}6} \approx 4{,}2235$$. Per ajustar la recta fem servir la mateixa versió matricial dels mínims quadrats que en casos anteriors. Imposem $$Y_i = a + b\,t_i$$ a les hores $$t = 0, 3, \dots, 15$$ i obtenim un sistema $$Ax = B$$ amb més equacions que incògnites:

$$
A = \begin{pmatrix}1&0\\ 1&3\\ 1&6\\ 1&9\\ 1&12\\ 1&15\end{pmatrix},\qquad
x = \begin{pmatrix}a\\ b\end{pmatrix},\qquad
B = \begin{pmatrix}4{,}2235\\ 2{,}5718\\ 1{,}0327\\ -0{,}6774\\ -2{,}1369\\ -3{,}8468\end{pmatrix},\qquad
x = (A^\top A)^{-1}A^\top B .
$$

Fent els productes, $$A^\top A = \begin{pmatrix}6&45\\ 45&495\end{pmatrix}$$ i $$A^\top B = \begin{pmatrix}1{,}1669\\ -75{,}5298\end{pmatrix}$$. Les entrades són justament $$m$$, $$\sum t_i$$, $$\sum t_i^2$$, $$\sum Y_i$$ i $$\sum t_iY_i$$; per això, a mà, es pot omplir una taula de sumes en lloc de multiplicar les matrius. Amb la inversa $$2\times 2$$,

$$
\begin{pmatrix}a\\ b\end{pmatrix} = \frac{1}{945}\begin{pmatrix}495&-45\\ -45&6\end{pmatrix}\begin{pmatrix}1{,}1669\\ -75{,}5298\end{pmatrix} \approx \begin{pmatrix}4{,}2079\\ -0{,}5351\end{pmatrix} .
$$

Per tant, $$r \approx 0{,}5351$$ h$$^{-1}$$ i $$N_0 = \frac{K}{1 + e^{a}} \approx 9{,}75$$, molt a prop de la dada real (9,6).

## 7. Comprovació amb MATLAB

```matlab
syms N(t) r K N0
Nsol(t) = dsolve(diff(N,t) == r*N*(1 - N/K), N(0) == N0)
simplify(Nsol)   % la forma exacta pot variar; és equivalent a K/(1 + C e^{-rt})
```

Amb una mica d'àlgebra (per exemple, dividint numerador i denominador per $$N_0$$), l'expressió de MATLAB es converteix en la nostra, amb $$C = (K - N_0)/N_0$$.

---

*Referències:* P.-F. Verhulst (1838), *Correspondance mathématique et physique* 10, 113–121 · T. Carlson (1913), *Biochemische Zeitschrift* 57, 313–334 · R. Pearl (1927), *The Quarterly Review of Biology* 2(4), 532–548.
