import{r as p,R as t}from"./iframe-CxxKI_vE.js";import{L as m}from"./LineChart-i2BaR_3E.js";import{R as s}from"./zIndexSlice-B3x-GMNU.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DXJIzulr.js";import{X as d}from"./XAxis-DPUFoVFM.js";import{Y as y}from"./YAxis-CPz6Ye9M.js";import{L as u}from"./Legend-DNV9Z1aF.js";import{L as h}from"./Line-C2oXpneN.js";import{T as g}from"./Tooltip-Bha5jseS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-53XTqX1c.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-gFtuZuPz.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Label-BClXFDzS.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CJvyB_Ry.js";import"./symbol-B7GUMnLH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-DrOrdgef.js";import"./dataEntryStyles-BE8KM2Ts.js";import"./Curve-D-vNvA7M.js";import"./step-DIS7I0qx.js";import"./useAnimationId-BME38BFz.js";import"./ActivePoints-CaMZO1Rc.js";import"./Dot-f8XvM9Mt.js";import"./activeStyles-DKaGy7q1.js";import"./ErrorBarContext-DnUxO9Pd.js";import"./SetGraphicalItem-DtaoZvoV.js";import"./ActiveShapeUtils-Lplzo8Hn.js";import"./useEffectiveDataKey-DlzBWNwf.js";import"./Cross-B2c9-H2E.js";import"./Rectangle-CBa8RNN6.js";import"./util-Dxo8gN5i.js";import"./Sector-C_GL0YDe.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
