import{r as p,R as t}from"./iframe-BqLR4U_p.js";import{L as m}from"./LineChart-DPjENjcM.js";import{R as s}from"./zIndexSlice-C4CTaLXg.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DSp3Qdt_.js";import{X as d}from"./XAxis-DiG00HgZ.js";import{Y as y}from"./YAxis-CjDis4nW.js";import{L as u}from"./Legend-C82SS0eF.js";import{L as h}from"./Line-Yjha-RXN.js";import{T as g}from"./Tooltip-B3Raae-s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CaeK40gh.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./axisSelectors-k-N9Zcph.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./polarAxisSelectors-B9o8N87k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./CartesianAxis-s3dumznX.js";import"./tags-1ets24TJ.js";import"./Layer-CfAtA66u.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./Label-CKacyjmh.js";import"./types-BraAduyh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BWDe5XWM.js";import"./dataEntryStyles-DljlOK2K.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./useAnimationId-Ck64vs8A.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./activeStyles-BFsiLvkc.js";import"./ErrorBarContext-DBZ7_qOa.js";import"./SetGraphicalItem-DAww3anf.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./useEffectiveDataKey-CYvuGQTM.js";import"./Cross-CPgdCGvl.js";import"./Rectangle-DXjFsZ6Y.js";import"./util-Dxo8gN5i.js";import"./Sector-tzeJHe0d.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
