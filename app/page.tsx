
export default function ApiDocs() {
    const baseUrl = "http://localhost:3000/api/safra";

    const endpoints = [
        {
            method: "GET",
            path: "/api/v1/safra",
            description: "Retorna todos os registros de manejo por UF.",
            params: "Nenhum"
        },
        {
            method: "GET",
            path: "/api/v1/safra?uf=MT",
            description: "Filtra os dados de um estado específico.",
            params: "uf (String: MT, PR, RS, etc)"
        },
        {
            method: "GET",
            path: "/api/v1/safra?uf=BR",
            description: "Retorna o consolidado nacional calculado via média ponderada.",
            params: "uf=BR"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold text-emerald-700 mb-2">API Daad 🌿</h1>
                    <p className="text-slate-600">Documentação técnica para consumo de dados de manejo e logística.</p>
                </header>

                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Endpoints</h2>
                    <div className="overflow-hidden border rounded-lg bg-white">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Método</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rota</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Descrição</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {endpoints.map((endpoint, i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4 whitespace-nowrap"><span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded uppercase">{endpoint.method}</span></td>
                                        <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-blue-600">{endpoint.path}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{endpoint.description}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Exemplo de Resposta JSON</h2>
                    <div className="bg-slate-900 rounded-lg p-6 overflow-x-auto shadow-lg">
                        <pre className="text-emerald-400 text-sm">
                            {JSON.stringify([
                                {
                                    "cultivo": "Soja",
                                    "fase": "Colheita",
                                    "atualizacao": "2024-03-20T14:00:00Z",
                                    "percentual": 85.5,
                                    "estado": "Ritmo acelerado devido ao tempo seco.",
                                    "uf": {
                                        "nome": "MT",
                                        "condicao": "Favorável"
                                    },
                                    "insight": "Oportunidade de venda: MT liderando a oferta."
                                }
                            ], null, 2)}
                        </pre>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Dicas de Implementação</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-white border rounded-lg shadow-sm">
                            <h3 className="font-bold text-emerald-800 mb-2">Filtro Brasil</h3>
                            <p className="text-sm text-slate-600">
                                O parâmetro <code className="bg-slate-100 px-1 rounded">uf=BR</code> não consulta a tabela física,
                                mas sim uma <strong>View PostgreSql</strong> que calcula as médias em tempo real.
                            </p>
                        </div>
                        <div className="p-4 bg-white border rounded-lg shadow-sm">
                            <h3 className="font-bold text-emerald-800 mb-2">Caching</h3>
                            <p className="text-sm text-slate-600">
                                Esta API utiliza o <strong>Next.js Route Handler</strong>. Recomenda-se implementar
                                <code className="bg-slate-100 px-1 rounded">revalidate</code> de 3600 segundos para dados de safra.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}