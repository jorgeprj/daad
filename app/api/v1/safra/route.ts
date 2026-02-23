import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const uf = searchParams.get('uf')?.toUpperCase();

    try {
        if (uf === 'BR') {
            const { data, error } = await supabase
                .from('view_safra_brasil')
                .select('*');

            if (error) throw error;

            const formattedBrasil = data.map(item => ({
                cultivo: item.cultivo_nome,
                fase: item.fase_nome,
                atualizacao: item.data_atualizacao,
                percentual: item.percentual_fase,
                estado: item.estado_descricao,
                uf: {
                    nome: 'BR',
                    condicao: item.condicao_climatica
                },
                insight: item.insight_ia
            }));

            return NextResponse.json(formattedBrasil);
        }

        let query = supabase
            .from('safras_progresso')
            .select(`
                id,
                uf,
                fase_nome,
                percentual_fase,
                estado_descricao,
                condicao_climatica,
                insight_ia,
                data_atualizacao,
                cultivos ( nome )
            `);

        if (uf) {
            query = query.eq('uf', uf);
        }

        const { data, error } = await query;
        if (error) throw error;

        const formattedData = data.map(item => {
            const cultivoObj = Array.isArray(item.cultivos) 
                ? item.cultivos[0] 
                : item.cultivos;

            return {
                cultivo: cultivoObj?.nome || 'Não informado',
                fase: item.fase_nome,
                atualizacao: item.data_atualizacao,
                percentual: item.percentual_fase,
                estado: item.estado_descricao,
                uf: {
                    nome: item.uf,
                    condicao: item.condicao_climatica
                },
                insight: item.insight_ia
            };
        });

        return NextResponse.json(formattedData);

    } catch (error: any) {
        console.error('Erro na rota /safra:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}