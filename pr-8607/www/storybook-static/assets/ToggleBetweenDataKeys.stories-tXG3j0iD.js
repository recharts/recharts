import{r as p,R as t}from"./iframe-DkI7AxNy.js";import{L as m}from"./LineChart-BPDTKV-8.js";import{R as s}from"./zIndexSlice-DUtlLSVy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DhdQOmW6.js";import{X as d}from"./XAxis-BlTj3qSe.js";import{Y as y}from"./YAxis-BXXKGDnw.js";import{L as u}from"./Legend-CQ0PoJsp.js";import{L as h}from"./Line-Do-5_uSA.js";import{T as g}from"./Tooltip-BtNGSEUP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D9QFgefz.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D6-pPTzY.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./CartesianAxis-CHB0FcVj.js";import"./tags-1ets24TJ.js";import"./Layer-BRuLR50D.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./Label-B_0P_Bzf.js";import"./types-B2gkiDU1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DMFoDkW7.js";import"./symbol-4w79xjWe.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BxN60S30.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Curve-BM9wnBbj.js";import"./step-p4_Ei4XC.js";import"./useAnimationId-BezCjxqk.js";import"./ActivePoints-2kUBsfpU.js";import"./Dot-DKWELDXI.js";import"./activeStyles-DxQuOQvy.js";import"./ErrorBarContext-D7YkL8in.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./useEffectiveDataKey-BMnCc46X.js";import"./Cross-QUUtrqcf.js";import"./Rectangle-B-YNDrZo.js";import"./util-Dxo8gN5i.js";import"./Sector-2ybbEZ1Y.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
