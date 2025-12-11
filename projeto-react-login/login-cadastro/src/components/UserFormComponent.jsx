import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserFormComponent() {
  // Injeta CSS apenas para este componente
  useEffect(() => {
    const id = "userform-styles";
    if (!document.getElementById(id)) {
      const style = document.createElement("style");
      style.id = id;
      style.innerHTML = `
        body { font-family: Arial, sans-serif; background-color: #f0f0f0; }
        .uf-wrapper { width: 100%; display:flex; justify-content:center; flex-direction: column; align-items:center; padding:40px 16px; }
        .uf-card { width: 520px; background: #fff; padding: 28px; border-radius: 10px; box-shadow: 0 4px 18px rgba(0,0,0,0.1); margin-top: 16px; }
        .uf-title { text-align: center; font-size: 22px; margin-bottom: 18px; font-weight: 700; }
        .uf-main-title { font-size: 20px; text-align:center; font-weight:700; max-width: 700px; margin-bottom: 16px; }
        .uf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .uf-grid .uf-full { grid-column: 1 / -1; }
        label { display:block; font-size: 13px; margin-bottom:6px; color:#222; font-weight:600; }
        input, select { width:100%; padding:8px 10px; border:1px solid #bbb; border-radius:6px; font-size:14px; }
        .uf-actions { margin-top:16px; display:flex; gap:10px; }
        .btn-primary { background:#4a4a4a; color:#fff; border:none; padding:8px 14px; border-radius:6px; cursor:pointer; font-weight:600; }
        .btn-secondary { background:transparent; border:1px solid #999; padding:8px 14px; border-radius:6px; cursor:pointer; }
        .uf-error { color:#c0392b; font-size:12px; margin-top:6px; }
        .uf-result { background:#f9f9f9; padding:12px; border-radius:6px; margin-top:16px; font-size:14px; }
        .uf-popup { font-size:12px; color:#555; background:#eef; padding:8px; border-radius:6px; margin-bottom:12px; }
        @media (max-width:560px){ .uf-card{ width: 100%; padding:18px } .uf-grid{ grid-template-columns: 1fr } }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const [form, setForm] = useState({
    income: "",
    costs: "",
    profession: "Psicólogo(a)",
    sendCalculations: false,
    email: "",
    nafEmail: "",
  });

  const [errors, setErrors] = useState({});
  const [results, setResults] = useState(null);
  const [sendingNAF, setSendingNAF] = useState(false);
  const [nafStatus, setNafStatus] = useState("");

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const irpfTable = [
    { limit: 2427.35, rate: 0, deduction: 0 },
    { limit: 3641.03, rate: 0.075, deduction: 182.16 },
    { limit: 7087.22, rate: 0.15, deduction: 545.2 },
    { limit: 15000, rate: 0.225, deduction: 1090.36 },
    { limit: Infinity, rate: 0.275, deduction: 1637.11 },
  ];

  const calculateIRPF = (base) => {
    for (let i = 0; i < irpfTable.length; i++) {
      if (base <= irpfTable[i].limit) {
        const result = base * irpfTable[i].rate - irpfTable[i].deduction;
        return result > 0 ? result : 0;
      }
    }
    return 0;
  };

  const calculatePJ = (income) => {
    const proLabore = Math.max(income * 0.28, 1518);
    const simples = income * 0.06;
    const inss = proLabore * 0.11;
    const total = simples + inss;
    return { proLabore, simples, inss, total };
  };

  const validateAll = () => {
    const v = {};
    if (!form.income) v.income = "Renda mensal é obrigatória.";
    else if (parseFloat(form.income) > 15000)
      v.income = "Renda máxima permitida é R$ 15.000.";
    if (!form.costs) v.costs = "Total de custos mensais é obrigatório.";
    if (!form.profession) v.profession = "Profissão é obrigatória.";
    if (form.sendCalculations) {
      if (!form.email) v.email = "Email é obrigatório quando enviar cálculos.";
      else if (!validateEmail(form.email)) v.email = "Email inválido.";
    }
    if (form.nafEmail && !validateEmail(form.nafEmail))
      v.nafEmail = "Email do NAF inválido.";
    return v;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validateAll();
    setErrors(v);
    setNafStatus("");
    if (Object.keys(v).length === 0) {
      const income = parseFloat(form.income);
      const costs = parseFloat(form.costs);
      const basePF = income - costs;

      const irpf = calculateIRPF(basePF);
      const pj = calculatePJ(income);

      const res = { basePF, irpf, pj };
      setResults(res);

      // envia ao NAF se tiver e-mail
      if (form.nafEmail) {
        try {
          setSendingNAF(true);
          const response = await axios.post("http://localhost:3001/send-naf-email", {
            email: form.nafEmail,
            results: res,
          });
          if (response.data.success) setNafStatus("E-mail enviado ao NAF com sucesso!");
          else setNafStatus("Falha ao enviar e-mail ao NAF.");
        } catch (err) {
          console.error(err);
          setNafStatus("Erro ao enviar e-mail ao NAF.");
        } finally {
          setSendingNAF(false);
        }
      }
    }
  };

  const handleReset = () => {
    setForm({
      income: "",
      costs: "",
      profession: "Psicólogo(a)",
      sendCalculations: false,
      email: "",
      nafEmail: "",
    });
    setErrors({});
    setResults(null);
    setNafStatus("");
  };

  return (
    <div className="uf-wrapper">
      <h1 className="uf-main-title">
        Calculadora web de tributação de Pessoa Física (PF) e Jurídica (PJ)
      </h1>

      <div className="uf-card">
        <h2 className="uf-title">Calculadora de Tributação PF/PJ</h2>

        <div className="uf-popup">
          <strong>Informações:</strong>
          <p><strong>Renda Mensal:</strong> Valor antes de despesas.</p>
          <p><strong>Custos Mensais:</strong> Despesas do trabalho que reduzem a base do IR.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="uf-grid">
            <div>
              <label>Renda Mensal (R$) *</label>
              <input
                type="number"
                name="income"
                value={form.income}
                onChange={handleChange}
                step="0.01"
                min="0"
              />
              {errors.income && <div className="uf-error">{errors.income}</div>}
            </div>

            <div>
              <label>Total de Custos Mensais (R$) *</label>
              <input
                type="number"
                name="costs"
                value={form.costs}
                onChange={handleChange}
                step="0.01"
                min="0"
              />
              {errors.costs && <div className="uf-error">{errors.costs}</div>}
            </div>

            <div className="uf-full">
              <label>Profissão *</label>
              <select
                name="profession"
                value={form.profession}
                onChange={handleChange}
              >
                <option>Psicólogo(a)</option>
                <option>Outro</option>
              </select>
              {errors.profession && <div className="uf-error">{errors.profession}</div>}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                name="sendCalculations"
                type="checkbox"
                checked={form.sendCalculations}
                onChange={handleChange}
              />
              <div style={{ fontSize: 13 }}>
                <div style={{ fontWeight: 700 }}>Deseja enviar os cálculos por e-mail?</div>
                <div style={{ color: "#666" }}>Se sim, informe abaixo.</div>
              </div>
            </div>

            {form.sendCalculations && (
              <div className="uf-full">
                <label>E-mail para envio *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="uf-error">{errors.email}</div>}
              </div>
            )}

            <div className="uf-full">
              <label>E-mail do NAF (opcional)</label>
              <input
                type="email"
                name="nafEmail"
                value={form.nafEmail}
                onChange={handleChange}
                placeholder="naf@exemplo.edu.br"
              />
              {errors.nafEmail && <div className="uf-error">{errors.nafEmail}</div>}
            </div>
          </div>

          <div className="uf-actions">
            <button type="submit" className="btn-primary">Calcular</button>
            <button type="button" onClick={handleReset} className="btn-secondary">Limpar</button>
          </div>
        </form>

        {results && (
          <div className="uf-result">
            <strong>Resultados da Tributação:</strong>
            <p><strong>PF</strong></p>
            <p>Base: R$ {results.basePF.toFixed(2)}</p>
            <p>IR a pagar: R$ {results.irpf.toFixed(2)}</p>

            <p><strong>PJ</strong></p>
            <p>Pró-labore: R$ {results.pj.proLabore.toFixed(2)}</p>
            <p>Simples Nacional: R$ {results.pj.simples.toFixed(2)}</p>
            <p>INSS: R$ {results.pj.inss.toFixed(2)}</p>
            <p><strong>Total PJ: R$ {results.pj.total.toFixed(2)}</strong></p>

            <div style={{
              marginTop: 12, fontWeight: 700, padding: "10px", borderRadius: 6, textAlign: "center",
              backgroundColor: results.irpf <= results.pj.total ? "#d4edda" : "#f8d7da",
              color: results.irpf <= results.pj.total ? "#155724" : "#721c24",
              border: results.irpf <= results.pj.total ? "1px solid #c3e6cb" : "1px solid #f5c6cb"
            }}>
              Recomendação: {results.irpf <= results.pj.total ? "PF é mais vantajosa." : "PJ é mais vantajosa."}
            </div>

            {sendingNAF && <p>Enviando e-mail ao NAF...</p>}
            {nafStatus && <p>{nafStatus}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
