import{r as p,R as t}from"./iframe-BthJJtMy.js";import{L as n}from"./LineChart-DdPYMD_1.js";import{R as s}from"./zIndexSlice-DuSzC55-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B_xwfTfY.js";import{X as d}from"./XAxis-D2GHjuBf.js";import{Y as y}from"./YAxis-gX6yrFLo.js";import{L as u}from"./Legend-UyuvTPRY.js";import{L as h}from"./Line-CcJ50plZ.js";import{T as g}from"./Tooltip-CpDASSiZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CwtoOEQw.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./axisSelectors-D3Jak8_3.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BMBwCCuu.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./CartesianAxis-ClGC_kWO.js";import"./Layer-DGSZXcBi.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./Label-BB6tQ8QD.js";import"./types-DtoYKPT3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BgBEF3-w.js";import"./uniqBy-D72LkQs5.js";import"./iteratee-BSnsD20z.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-ByS1twsY.js";import"./Curve-Bzmhi7Cr.js";import"./step-tuVLjIMl.js";import"./dataEntryStyles-CuHjdOvE.js";import"./ActivePoints-Dci9Xp__.js";import"./Dot-BA2qd1v6.js";import"./activeStyles-zzV9HTJz.js";import"./useAnimationId-DFDtHr-t.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./Cross-CiBofG0A.js";import"./Rectangle-Dg77FM7F.js";import"./util-Dxo8gN5i.js";import"./Sector-D0UoKwNy.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
