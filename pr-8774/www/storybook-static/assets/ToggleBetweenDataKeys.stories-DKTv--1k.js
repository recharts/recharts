import{r as p,R as t}from"./iframe-AN9rxDAo.js";import{L as m}from"./LineChart-C_EXUcI2.js";import{R as s}from"./zIndexSlice-Df8gEcpn.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-qrks3DIR.js";import{X as d}from"./XAxis-Rnn54-NY.js";import{Y as y}from"./YAxis-CP-Vb0VL.js";import{L as u}from"./Legend-BOBOREl1.js";import{L as h}from"./Line-BRzN7yNm.js";import{T as g}from"./Tooltip-BbpO7FP3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bv7PL4_f.js";import"./resolveDefaultProps-CQcrAVdH.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B85p7f-a.js";import"./redux-toolkit.esm-CeYjFd7c.js";import"./index-Cfub4SVQ.js";import"./index-CiNNA308.js";import"./polarAxisSelectors-Ba010Waw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BgIEoHiD.js";import"./index-DIirTIe_.js";import"./renderedTicksSlice-CrA7a7SB.js";import"./index-wIAWX7EZ.js";import"./fillDefinitions-DNSief44.js";import"./CartesianChart-SHV32fB1.js";import"./chartDataContext-fS8B1f_A.js";import"./CategoricalChart-BjE3j6Nz.js";import"./CartesianAxis-BbvqgS8Z.js";import"./tags-1ets24TJ.js";import"./Layer-D3asOj1o.js";import"./Text-CnH7mPJ6.js";import"./ZIndexLayer-Co_tqLnJ.js";import"./Label-BM2nLRZK.js";import"./types-BdLRymEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BUcVVSkT.js";import"./symbol-B0y3Cz6M.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CXG2M_eM.js";import"./step-BATXYkju.js";import"./useAnimationId-orR8lJXI.js";import"./dataEntryStyles-BOHueQz5.js";import"./ActivePoints-Bt81d37c.js";import"./Dot-DbVV0YOE.js";import"./activeStyles-uCKXEs8_.js";import"./ErrorBarContext-DEaJ9aiw.js";import"./SetGraphicalItem-BDs3ejXG.js";import"./useIsDotOffScreen-ChLGV0Eo.js";import"./ActiveShapeUtils-CFB3xa9y.js";import"./useEffectiveDataKey-X0EIuRHa.js";import"./Cross-Bqqu4b4Q.js";import"./Rectangle-D1VfDFc5.js";import"./util-Dxo8gN5i.js";import"./Sector-DGrZrLEu.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};
