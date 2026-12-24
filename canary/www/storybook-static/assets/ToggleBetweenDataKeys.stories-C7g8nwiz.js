import{r as p,R as t}from"./iframe-DuGtMXo8.js";import{L as m}from"./LineChart-DGmuVoYw.js";import{R as s}from"./zIndexSlice-7YlMwvJ_.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DzWVxxny.js";import{X as d}from"./XAxis-DgezNN4C.js";import{Y as y}from"./YAxis-BJvltq4_.js";import{L as u}from"./Legend-CZeHyKZ7.js";import{L as h}from"./Line-xAI0Ij0q.js";import{T as g}from"./Tooltip-B0QD4Pi0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BJBUEv6C.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-EvKyCabM.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./polarAxisSelectors-_2f1joXy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./Layer-Bc4rQnea.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Label-DFYFvgCA.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./useAnimationId-lnGfYU21.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./activeStyles-BhY1i0AX.js";import"./ErrorBarContext-cwLCBHom.js";import"./SetGraphicalItem-8nGItig0.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./Cross-D6qf6Nl0.js";import"./Rectangle-CNEk9a82.js";import"./util-Dxo8gN5i.js";import"./Sector-D27s-ums.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
