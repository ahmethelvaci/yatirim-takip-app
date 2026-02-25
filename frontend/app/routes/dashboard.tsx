// frontend/app/routes/dashboard.tsx
import { useLoaderData } from "react-router";
import api from "../api";

// Veriyi sayfa yüklenmeden önce çeken fonksiyon
export async function loader() {
    try {
        const response = await api.get("/dashboard");
        return response.data;
    } catch (error) {
        console.error("Dashboard verisi alınamadı:", error);
        return { transactions: [], summary: { total: 0 } };
    }
}

export default function Dashboard({ loaderData }: any) {
    const data = loaderData; // loader'dan gelen veriyi alıyoruz

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h2>Portföy Özeti</h2>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
                <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
                    <h3>Toplam Yatırım</h3>
                    <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                        {data.summary?.total || 0} TL
                    </p>
                </div>
            </div>

            <h3>Son İşlemler</h3>
            <table border={1} style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr style={{ background: "#f4f4f4" }}>
                        <th>Tarih</th>
                        <th>Fon</th>
                        <th>İşlem</th>
                        <th>Miktar</th>
                        <th>Birim Fiyat</th>
                        <th>Toplam</th>
                    </tr>
                </thead>
                <tbody>
                    {data.transactions?.length > 0 ? (
                        data.transactions.map((t: any) => (
                            <tr key={t.id}>
                                <td>{new Date(t.date).toLocaleDateString()}</td>
                                <td>{t.fund.name}</td>
                                <td>{t.type}</td>
                                <td>{t.amount}</td>
                                <td>{t.unitPrice} TL</td>
                                <td>{(t.amount * t.unitPrice).toFixed(2)} TL</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} style={{ textAlign: "center", padding: "1rem" }}>
                                Henüz işlem kaydı bulunmuyor.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}