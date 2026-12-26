"""Junta os arquivos desta pasta e gera o ../index.html. Uso: python fonte/monta.py"""
from pathlib import Path

AQUI = Path(__file__).resolve().parent
# A ordem importa: tudo roda no mesmo bloco.
ORDEM = ('p4', 'p2', 'p5', 'p8', 'p6', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18', 'p19', 'p20', 'p21', 'p22', 'p23', 'p24', 'p25', 'p26', 'p27', 'p28', 'p29', 'p30', 'p31', 'p32', 'p33', 'p34', 'p35', 'p36', 'p37', 'p38', 'p39', 'p40', 'p41', 'p42', 'p43', 'p44', 'p45', 'p46', 'p47', 'p48', 'p49', 'p50', 'p51', 'p52', 'p53', 'p54', 'p55', 'p56', 'p57', 'p58', 'p59', 'p60', 'p61', 'p62', 'p63', 'p64', 'p65', 'p66', 'p67', 'p68', 'p69', 'p7')


def ler(nome):
    return (AQUI / nome).read_text(encoding='utf-8')


js = '\n'.join([ler('p1.js').replace('/*CEU*/', ler('p1b.js'))] + [ler(f'{n}.js') for n in ORDEM])
(AQUI.parent / 'index.html').write_text(ler('pag.html').replace('/*JS*/', js), encoding='utf-8')
