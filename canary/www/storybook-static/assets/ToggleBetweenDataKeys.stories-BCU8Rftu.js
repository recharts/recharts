import{r as p,R as t}from"./iframe-DVtU0N0E.js";import{L as n}from"./LineChart-2sd5Jrag.js";import{R as s}from"./zIndexSlice-BK7d0DpW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DF5hwD-F.js";import{X as d}from"./XAxis-Dq-K3ovz.js";import{Y as y}from"./YAxis-C7__K7Cx.js";import{L as u}from"./Legend-CAhheVWD.js";import{L as h}from"./Line-B_BZF9Od.js";import{T as g}from"./Tooltip-CJdz6d0T.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DwftD5Dh.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./axisSelectors-mY6oKJUw.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./Label-CeiAtsZo.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BWBDMcBl.js";import"./Curve-B001YDgo.js";import"./step-DTegPhCu.js";import"./dataEntryStyles-BUgymvcQ.js";import"./ActivePoints-_m87o-Qk.js";import"./Dot-C2qqxyVq.js";import"./activeStyles-DxJh8bvb.js";import"./useAnimationId-KA_PVeZZ.js";import"./ErrorBarContext-D2en7b6S.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./Cross-Ch4NEk_v.js";import"./Rectangle-BV2TPOOd.js";import"./util-Dxo8gN5i.js";import"./Sector-56W3seHV.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
