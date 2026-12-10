import{r as p,R as t}from"./iframe-SI6OK17z.js";import{L as m}from"./LineChart-BC260yVF.js";import{R as s}from"./zIndexSlice-C5vO6j7h.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CBbFGvgC.js";import{X as d}from"./XAxis-CdUkcYh_.js";import{Y as y}from"./YAxis-B7AoDd9I.js";import{L as u}from"./Legend-NnVlUdBS.js";import{L as h}from"./Line-BvFQIKYs.js";import{T as g}from"./Tooltip-jmEmL37L.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DyLoLkfd.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CIVBtSZt.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./Layer-Gn-BqzN7.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./Label-BSn6NbXE.js";import"./types-Dyn2Ojds.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BUmrLwIz.js";import"./symbol-BKoYMP0P.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BaSHQYX3.js";import"./Curve-BUSq0uu9.js";import"./step-fBauRzRr.js";import"./useAnimationId-D_Ffhzqi.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./ActivePoints-PXyogok9.js";import"./Dot-DNEbivSp.js";import"./activeStyles-Dyt8fYor.js";import"./ErrorBarContext-C6YvrWrX.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./useEffectiveDataKey-BgpsuqhJ.js";import"./Cross-GqUnv68a.js";import"./Rectangle-DOMOCFte.js";import"./util-Dxo8gN5i.js";import"./Sector-BvsxA3Tl.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
