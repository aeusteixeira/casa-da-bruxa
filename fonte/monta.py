"""Junta os arquivos desta pasta e gera o ../index.html. Uso: python fonte/monta.py"""
from pathlib import Path

AQUI = Path(__file__).resolve().parent
# A ordem importa: tudo roda no mesmo bloco.
ORDEM = ('p4', 'p2', 'p5', 'p8', 'p6', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p7')


def ler(nome):
    return (AQUI / nome).read_text(encoding='utf-8')


js = '\n'.join([ler('p1.js').replace('/*CEU*/', ler('p1b.js'))] + [ler(f'{n}.js') for n in ORDEM])
(AQUI.parent / 'index.html').write_text(ler('pag.html').replace('/*JS*/', js), encoding='utf-8')
